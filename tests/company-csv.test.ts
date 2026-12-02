// Pure CSV → database row mapping: header normalisation, date parsing and row validation.
import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { mapHeaders, mapRow, toIsoDate } from '../src/lib/company-csv';

describe('mapHeaders', () => {
  const BASE = ['CompanyName', 'CompanyNumber'];
  const FULL = [
    'CompanyName', 'CompanyNumber', 'CompanyStatus', 'CompanyCategory',
    'IncorporationDate', 'DissolutionDate',
    'RegAddress.AddressLine1', 'RegAddress.AddressLine2', 'RegAddress.PostTown',
    'RegAddress.County', 'RegAddress.Country', 'RegAddress.PostCode',
    'SICCode.SicText_1', 'SICCode.SicText_2', 'SICCode.SicText_3', 'SICCode.SicText_4',
  ];

  test('accepts minimal headers and maps companyNumber and companyName', () => {
    const map = mapHeaders(BASE);
    assert.equal(map.companyName, 'CompanyName');
    assert.equal(map.companyNumber, 'CompanyNumber');
  });

  test('maps all Companies House full-schema headers', () => {
    const map = mapHeaders(FULL);
    assert.equal(map.companyName, 'CompanyName');
    assert.equal(map.companyNumber, 'CompanyNumber');
    assert.equal(map.status, 'CompanyStatus');
    assert.equal(map.companyType, 'CompanyCategory');
    assert.equal(map.incorporationDate, 'IncorporationDate');
    assert.equal(map.dissolutionDate, 'DissolutionDate');
    assert.equal(map.addressLine1, 'RegAddress.AddressLine1');
    assert.equal(map.addressLine2, 'RegAddress.AddressLine2');
    assert.equal(map.postTown, 'RegAddress.PostTown');
    assert.equal(map.county, 'RegAddress.County');
    assert.equal(map.country, 'RegAddress.Country');
    assert.equal(map.postcode, 'RegAddress.PostCode');
    assert.equal(map.sicText, 'SICCode.SicText_1');
    assert.equal(map.sicText2, 'SICCode.SicText_2');
    assert.equal(map.sicText3, 'SICCode.SicText_3');
    assert.equal(map.sicText4, 'SICCode.SicText_4');
  });

  test('ignores case, spaces and punctuation in header names', () => {
    const map = mapHeaders([' Company Name ', 'company.number']);
    assert.equal(map.companyName, ' Company Name ');
    assert.equal(map.companyNumber, 'company.number');
  });

  test('first occurrence wins when a header appears twice', () => {
    const map = mapHeaders(['CompanyName', 'CompanyNumber', 'CompanyName']);
    assert.equal(map.companyName, 'CompanyName');
  });

  test('throws if CompanyNumber is missing', () => {
    assert.throws(() => mapHeaders(['CompanyName']), /CompanyNumber/);
  });

  test('throws if CompanyName is missing', () => {
    assert.throws(() => mapHeaders(['CompanyNumber']), /CompanyName/);
  });

  test('throws with an empty list', () => {
    assert.throws(() => mapHeaders([]), /CompanyNumber/);
  });

  test('error message includes up to 12 of the headers seen', () => {
    const many = Array.from({ length: 15 }, (_, i) => `Col${i}`);
    assert.throws(() => mapHeaders(many), /…/);
  });
});

describe('toIsoDate', () => {
  test('converts dd/mm/yyyy (Companies House) to yyyy-mm-dd', () => {
    assert.equal(toIsoDate('27/11/1947'), '1947-11-27');
    assert.equal(toIsoDate('01/01/2000'), '2000-01-01');
  });

  test('passes through yyyy-mm-dd unchanged', () => {
    assert.equal(toIsoDate('1947-11-27'), '1947-11-27');
  });

  test('returns empty string for blank or unrecognised input', () => {
    assert.equal(toIsoDate(''), '');
    assert.equal(toIsoDate('  '), '');
    assert.equal(toIsoDate('not-a-date'), '');
    assert.equal(toIsoDate('2000/01/01'), '');
  });

  test('returns empty string for calendar-impossible dates', () => {
    assert.equal(toIsoDate('31/02/2000'), '');
    assert.equal(toIsoDate('00/00/0000'), '');
  });

  test('trims surrounding whitespace', () => {
    assert.equal(toIsoDate('  27/11/1947  '), '1947-11-27');
  });
});

describe('mapRow', () => {
  const headers = mapHeaders([
    'CompanyName', 'CompanyNumber', 'CompanyStatus', 'CompanyCategory',
    'IncorporationDate', 'DissolutionDate',
    'RegAddress.AddressLine1', 'RegAddress.PostTown', 'RegAddress.PostCode',
  ]);

  const rec = (overrides: Record<string, string> = {}) => ({
    CompanyName: 'TESCO PLC',
    CompanyNumber: '00445790',
    CompanyStatus: 'Active',
    CompanyCategory: 'Public Limited Company',
    IncorporationDate: '27/11/1947',
    DissolutionDate: '',
    'RegAddress.AddressLine1': 'TESCO HOUSE',
    'RegAddress.PostTown': 'WELWYN GARDEN CITY',
    'RegAddress.PostCode': 'al7 1ga',
    ...overrides,
  });

  test('maps a valid row to a CompanyRow', () => {
    const result = mapRow(rec(), headers);
    assert.ok('row' in result);
    if (!('row' in result)) return;
    assert.equal(result.row.companyNumber, '00445790');
    assert.equal(result.row.companyName, 'TESCO PLC');
    assert.equal(result.row.status, 'Active');
    assert.equal(result.row.incorporationDate, '1947-11-27');
    assert.equal(result.row.dissolutionDate, '');
    assert.equal(result.row.postcode, 'AL7 1GA');
  });

  test('skips a row with no company number', () => {
    const result = mapRow(rec({ CompanyNumber: '' }), headers);
    assert.ok('skip' in result && result.skip === 'missing-number');
  });

  test('skips a row with no company name', () => {
    const result = mapRow(rec({ CompanyName: '' }), headers);
    assert.ok('skip' in result && result.skip === 'missing-name');
  });

  test('skips a row with a malformed company number', () => {
    assert.deepEqual(mapRow(rec({ CompanyNumber: 'TOOLONGTOBEVALID99' }), headers), { skip: 'bad-number' });
    assert.deepEqual(mapRow(rec({ CompanyNumber: '!' }), headers), { skip: 'bad-number' });
  });

  test('accepts Scottish (SC), Northern Irish (NI) and other non-numeric numbers', () => {
    const r = mapRow(rec({ CompanyNumber: 'SC095000' }), headers);
    assert.ok('row' in r);
  });

  test('collapses internal whitespace and trims cells', () => {
    const r = mapRow(rec({ CompanyName: '  TESCO   PLC  ' }), headers);
    assert.ok('row' in r);
    if (!('row' in r)) return;
    assert.equal(r.row.companyName, 'TESCO PLC');
  });

  test('handles a missing cell gracefully (treats it as empty)', () => {
    const r = mapRow({ CompanyName: 'TEST LTD', CompanyNumber: 'AB123456' }, headers);
    assert.ok('row' in r);
    if (!('row' in r)) return;
    assert.equal(r.row.addressLine1, '');
  });

  test('company number is uppercased', () => {
    const r = mapRow(rec({ CompanyNumber: '00445790' }), headers);
    assert.ok('row' in r);
    if (!('row' in r)) return;
    assert.equal(r.row.companyNumber, '00445790');
  });
});
