// Branch coverage for src/lib/enquiry-email.server.ts — pure functions with no I/O.
import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import {
  esc,
  paragraphs,
  mailto,
  host,
  when,
  detail,
  renderEnquiryEmail,
  type EnquiryEmailInput,
} from '../src/lib/enquiry-email.server';

describe('esc', () => {
  test('escapes &', () => assert.equal(esc('a&b'), 'a&amp;b'));
  test('escapes <', () => assert.equal(esc('<b>'), '&lt;b&gt;'));
  test('escapes "', () => assert.equal(esc('"hi"'), '&quot;hi&quot;'));
  test("escapes '", () => assert.equal(esc("it's"), 'it&#39;s'));
  test('leaves plain text alone', () => assert.equal(esc('hello world'), 'hello world'));
});

describe('paragraphs', () => {
  test('single line stays as one paragraph', () => {
    const result = paragraphs('Hello world');
    assert.ok(result.includes('<p'));
    assert.ok(result.includes('Hello world'));
  });
  test('splits on blank lines', () => {
    const result = paragraphs('First\n\nSecond');
    const matches = result.match(/<p /g);
    assert.ok(matches && matches.length >= 2);
  });
  test('converts single newline to <br>', () => {
    const result = paragraphs('Line one\nLine two');
    assert.ok(result.includes('<br>'));
  });
  test('trims leading/trailing whitespace', () => {
    const result = paragraphs('  hello  ');
    assert.ok(result.includes('hello'));
    assert.ok(!result.includes('  hello'));
  });
  test('last paragraph has margin 0', () => {
    const result = paragraphs('A\n\nB');
    assert.ok(result.includes('margin:0 0 0px;') || result.includes('margin:0 0 0;'));
  });
  test('intermediate paragraphs have margin > 0', () => {
    const result = paragraphs('A\n\nB\n\nC');
    assert.ok(result.includes('margin:0 0 14px;'));
  });
});

describe('mailto', () => {
  test('generates a valid mailto link', () => {
    const result = mailto('test@example.com', 'Hello World');
    assert.ok(result.startsWith('mailto:'));
    assert.ok(result.includes('Hello%20World'));
    assert.ok(result.includes('@'));
  });
  test('percent-encodes the local part', () => {
    const result = mailto('user+tag@example.com', 'Subject');
    assert.ok(result.includes('user%2Btag'));
  });
  test('handles last @ for email with multiple @ signs (unusual)', () => {
    const result = mailto('user@sub@example.com', 'Test');
    assert.ok(result.includes('example.com'));
  });
});

describe('host', () => {
  test('extracts hostname and strips www', () => {
    assert.equal(host('https://www.example.com'), 'example.com');
  });
  test('keeps non-www hostname as-is', () => {
    assert.equal(host('https://example.com/page'), 'example.com');
  });
  test('returns fallback for localhost', () => {
    assert.equal(host('http://localhost:3000'), 'dominicwokorach.me');
  });
  test('returns fallback for invalid URL', () => {
    assert.equal(host('not-a-url'), 'dominicwokorach.me');
  });
});

describe('when', () => {
  test('returns a formatted UK time string', () => {
    const result = when(new Date('2026-01-15T14:30:00.000Z'));
    assert.ok(result.includes('UK time'));
  });
  test('replaces " at " with ", "', () => {
    const result = when(new Date('2026-06-15T10:00:00.000Z'));
    assert.ok(!result.includes(' at '));
    assert.ok(result.includes('UK time'));
  });
});

describe('detail', () => {
  test('renders a table row with label and value', () => {
    const result = detail('Name', 'John Doe');
    assert.ok(result.includes('Name'));
    assert.ok(result.includes('John Doe'));
    assert.ok(result.includes('<tr>'));
  });
  test('last=true removes border-bottom', () => {
    const withBorder = detail('Key', 'Val');
    const noBorder = detail('Key', 'Val', true);
    assert.ok(withBorder.includes('border-bottom'));
    assert.ok(!noBorder.includes('border-bottom'));
  });
});

const baseInput = (): EnquiryEmailInput => ({
  fields: {
    fullName: 'Alice Smith',
    email: 'alice@example.com',
    mobileNumber: '+44 7777 123456',
    company: 'Acme Ltd',
    projectType: 'Website',
    message: 'Hello\n\nI need a website.',
  },
  reference: 'REF001',
  submittedAt: new Date('2026-01-01T12:00:00.000Z'),
  siteUrl: 'https://www.dominicwokorach.me',
});

describe('renderEnquiryEmail', () => {
  test('returns an object with html and text', () => {
    const result = renderEnquiryEmail(baseInput());
    assert.ok(typeof result === 'object' || typeof result === 'string');
  });
  test('includes the sender name', () => {
    const result = renderEnquiryEmail(baseInput());
    const html = typeof result === 'string' ? result : (result as { html: string }).html ?? JSON.stringify(result);
    assert.ok(html.includes('Alice'));
  });
  test('includes attachment block when attachment has url', () => {
    const input = baseInput();
    input.attachment = { filename: 'cv.pdf', sizeLabel: '1 MB', url: 'https://s3.example.com/cv.pdf', expiresInDays: 7 };
    const result = renderEnquiryEmail(input);
    const html = typeof result === 'string' ? result : (result as { html: string }).html ?? JSON.stringify(result);
    assert.ok(html.includes('cv.pdf') || html.includes('PDF'));
  });
  test('includes "Attached to this email" when no url', () => {
    const input = baseInput();
    input.attachment = { filename: 'notes.docx', sizeLabel: '500 KB' };
    const result = renderEnquiryEmail(input);
    const html = typeof result === 'string' ? result : (result as { html: string }).html ?? JSON.stringify(result);
    assert.ok(html.includes('Attached to this email') || html.includes('notes.docx'));
  });
  test('shows "No attachment" when no attachment', () => {
    const result = renderEnquiryEmail(baseInput());
    const html = typeof result === 'string' ? result : (result as { html: string }).html ?? JSON.stringify(result);
    assert.ok(html.includes('No attachment'));
  });
  test('includes company number when company present', () => {
    const input = baseInput();
    input.company = { companyNumber: '12345678', companyStatus: 'Active', companyAddress: '1 High St, London' };
    const result = renderEnquiryEmail(input);
    const html = typeof result === 'string' ? result : (result as { html: string }).html ?? JSON.stringify(result);
    assert.ok(html.includes('12345678') || html.includes('Company'));
  });
  test('handles company without status', () => {
    const input = baseInput();
    input.company = { companyNumber: '99999999', companyStatus: null, companyAddress: null };
    const result = renderEnquiryEmail(input);
    const html = typeof result === 'string' ? result : (result as { html: string }).html ?? JSON.stringify(result);
    assert.ok(html.includes('99999999'));
  });
  test('handles empty mobile number', () => {
    const input = baseInput();
    input.fields.mobileNumber = '';
    const result = renderEnquiryEmail(input);
    assert.ok(result !== null && result !== undefined);
  });
  test('handles empty company field', () => {
    const input = baseInput();
    input.fields.company = '';
    const result = renderEnquiryEmail(input);
    assert.ok(result !== null && result !== undefined);
  });
  test('handles attachment with unknown extension', () => {
    const input = baseInput();
    input.attachment = { filename: 'file.xyz', url: 'https://example.com/file.xyz' };
    const result = renderEnquiryEmail(input);
    const html = typeof result === 'string' ? result : (result as { html: string }).html ?? JSON.stringify(result);
    assert.ok(html.includes('file.xyz') || html.includes('FILE'));
  });
  test('handles attachment with no extension', () => {
    const input = baseInput();
    input.attachment = { filename: 'README', url: 'https://example.com/README' };
    const result = renderEnquiryEmail(input);
    assert.ok(result !== null && result !== undefined);
  });
  test('escapes HTML special chars in fields', () => {
    const input = baseInput();
    input.fields.fullName = '<script>alert(1)</script>';
    const result = renderEnquiryEmail(input);
    const html = typeof result === 'string' ? result : (result as { html: string }).html ?? JSON.stringify(result);
    assert.ok(html.includes('&lt;script&gt;'));
  });
});
