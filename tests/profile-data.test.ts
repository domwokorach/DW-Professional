import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { site } from '../src/config/site';
import { profile } from '../src/data/profile';
import { socialLinks } from '../src/data/social';

describe('approved professional profile', () => {
  test('GitHub bio is within GitHub\'s 160-character limit', () => {
    assert.ok(profile.githubBio.length <= 160, `${profile.githubBio.length} characters`);
  });

  test('headline and job title use the approved wording', () => {
    assert.equal(profile.jobTitle, 'Software Developer');
    assert.equal(profile.headline, 'Software Developer | Frontend & Full-Stack Development | React, TypeScript, Next.js & Python | Accessibility, UI/UX & CI/CD');
  });

  test('summary has the four approved paragraphs', () => {
    assert.equal(profile.summary.length, 4);
    assert.match(profile.summary[2], /Sky and Lloyds Banking Group/);
  });

  test('social links come from the profile and are https', () => {
    assert.deepEqual(socialLinks.map((s) => s.href), [profile.links.linkedin, profile.links.github]);
    for (const href of Object.values(profile.links)) assert.match(href, /^https:\/\//);
  });

  test('site metadata uses the profile job title, not the old Software Engineer wording', () => {
    assert.match(site.title, /Software Developer/);
    assert.doesNotMatch(site.description, /Software Engineer &/);
  });
});
