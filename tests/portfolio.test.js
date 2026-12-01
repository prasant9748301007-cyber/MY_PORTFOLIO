import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import {
  ABOUT_INFO,
  EDUCATION_LIST,
  NAV_LINKS,
  PERSONAL_INFO,
  PROJECTS,
  SKILL_CATEGORIES,
  SOCIAL_LINKS,
} from '../src/data/portfolio.js';
import { validateContactForm } from '../src/utils/validation.js';
import {
  CONTACT_COOLDOWN_MS,
  getEmailJsConfig,
  getRemainingCooldownSeconds,
} from '../src/utils/contact.js';

test('personal information and navigation links are configured with real CV details', () => {
  assert.equal(PERSONAL_INFO.name, 'Prasant Khadka');
  assert.equal(PERSONAL_INFO.title, 'Aspiring Full-Stack Developer');
  assert.equal(PERSONAL_INFO.location, 'Dolakha, Nepal');
  assert.equal(PERSONAL_INFO.phone, '+977 9748301007');
  assert.equal(PERSONAL_INFO.email, 'prasantkhadka812@gmail.com');
  assert.ok(!PERSONAL_INFO.email.includes('example.com'));
  assert.equal(PERSONAL_INFO.githubUrl, 'https://github.com/prasant9748301007-cyber');
  assert.equal(PERSONAL_INFO.linkedinUrl, 'https://linkedin.com/in/prasant-khadka-7032bb345');
  assert.equal(PERSONAL_INFO.instagramUrl, 'https://www.instagram.com/prashant__________7/');
  assert.equal(PERSONAL_INFO.facebookUrl, 'https://www.facebook.com/prashant.khadka.834740');
  assert.equal(PERSONAL_INFO.profileImage, '/images/profile.webp');
  assert.ok(existsSync(resolve(process.cwd(), 'public/images/profile.webp')));
  assert.ok(existsSync(resolve(process.cwd(), 'public/images/profile-560.webp')));
  assert.ok(existsSync(resolve(process.cwd(), 'public/images/profile.avif')));
  assert.ok(existsSync(resolve(process.cwd(), 'public/images/profile-560.avif')));
  assert.ok(existsSync(resolve(process.cwd(), 'public/images/profile.jpg')));
  assert.ok(existsSync(resolve(process.cwd(), 'public/images/profile.png')));
  assert.ok(existsSync(resolve(process.cwd(), 'Focused Coder at a Modern Workspace.png')));

  assert.equal(SOCIAL_LINKS.length, 4);
  assert.deepEqual(
    SOCIAL_LINKS.map((item) => item.id),
    ['github', 'linkedin', 'instagram', 'facebook']
  );
  for (const item of SOCIAL_LINKS) {
    assert.match(item.href, /^https:\/\//);
    assert.ok(item.ariaLabel.length > 0);
  }

  assert.equal(NAV_LINKS.length, 6);
  for (const link of NAV_LINKS) {
    assert.ok(link.href.startsWith('#'));
    assert.ok(link.label.length > 0);
  }
});

test('all six projects are included with Completed status and verified links', () => {
  assert.equal(PROJECTS.length, 6);
  assert.deepEqual(
    PROJECTS.map((project) => project.id),
    [
      'clipfetch',
      'hamrobio',
      'product-flow-tracer',
      'student-management-system',
      'smartvision',
      'tic-tac-toe',
    ]
  );

  for (const project of PROJECTS) {
    assert.equal(project.status, 'Completed');
    assert.ok(project.name.length > 0);
    assert.ok(project.description.length > 20);
    assert.ok(project.technologies.length > 0);
    if (project.githubUrl !== null) {
      assert.match(project.githubUrl, /^https:\/\/github\.com\/prasant9748301007-cyber\//);
    }
    assert.equal(project.liveDemoUrl, null);
  }
});

test('skills and education match CV categories and academic history', () => {
  assert.equal(SKILL_CATEGORIES.length, 6);
  assert.deepEqual(
    SKILL_CATEGORIES.map((group) => group.category),
    [
      'Programming Languages',
      'Frontend Development',
      'Backend Development',
      'Database',
      'Development Tools',
      'Additional Technologies',
    ]
  );
  for (const group of SKILL_CATEGORIES) {
    assert.ok(group.items.length > 0);
  }

  assert.equal(EDUCATION_LIST.length, 2);
  assert.match(EDUCATION_LIST[0].degree, /Bachelor of Information Technology \(BIT\)/);
  assert.match(EDUCATION_LIST[0].institution, /Kantipur City College/);
  assert.equal(EDUCATION_LIST[1].institution, 'Nobel Academy');

  assert.ok(ABOUT_INFO.paragraphs.length >= 2);
  assert.match(ABOUT_INFO.paragraphs.join(' '), /Kantipur City College/);
});

test('contact form validation catches invalid inputs and accepts valid inputs', () => {
  const emptyErrors = validateContactForm({
    name: ' ',
    email: '',
    subject: '',
    message: '',
  });
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.subject);
  assert.ok(emptyErrors.message);

  const shortErrors = validateContactForm({
    name: 'A',
    email: 'not-an-email',
    subject: 'Hi',
    message: 'Too short',
  });
  assert.ok(shortErrors.name);
  assert.ok(shortErrors.email);
  assert.ok(shortErrors.subject);
  assert.ok(shortErrors.message);

  const longMessageErrors = validateContactForm({
    name: 'Recruiter Name',
    email: 'recruiter@company.com',
    subject: 's'.repeat(151),
    message: 'x'.repeat(2001),
  });
  assert.ok(longMessageErrors.subject);
  assert.ok(longMessageErrors.message);

  const validErrors = validateContactForm({
    name: 'Recruiter Name',
    email: 'recruiter@company.com',
    subject: 'IT Internship Opportunity',
    message: 'Hello Prasant, we would like to discuss an IT internship.',
  });
  assert.deepEqual(validErrors, {});
});

test('EmailJS config and rate-limit helpers validate placeholders and cooldown', () => {
  assert.equal(getEmailJsConfig({}).isConfigured, false);
  assert.equal(
    getEmailJsConfig({
      VITE_EMAILJS_SERVICE_ID: 'your_service_id',
      VITE_EMAILJS_TEMPLATE_ID: 'template_123',
      VITE_EMAILJS_PUBLIC_KEY: 'pub_123',
    }).isConfigured,
    false
  );
  assert.equal(
    getEmailJsConfig({
      VITE_EMAILJS_SERVICE_ID: 'service_abc',
      VITE_EMAILJS_TEMPLATE_ID: 'template_xyz',
      VITE_EMAILJS_PUBLIC_KEY: 'public_key_123',
    }).isConfigured,
    true
  );

  const now = 1_700_000_000_000;
  assert.equal(getRemainingCooldownSeconds(now, 0), 0);
  assert.equal(getRemainingCooldownSeconds(now, now - 15_000), 45);
  assert.equal(getRemainingCooldownSeconds(now, now - CONTACT_COOLDOWN_MS), 0);
});
