import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ABOUT_INFO,
  EDUCATION_LIST,
  NAV_LINKS,
  PERSONAL_INFO,
  PROJECTS,
  SKILL_CATEGORIES,
} from '../src/data/portfolio.js';
import { validateContactForm } from '../src/utils/validation.js';

test('personal information and navigation links are configured with real CV details', () => {
  assert.equal(PERSONAL_INFO.name, 'Prasant Khadka');
  assert.equal(PERSONAL_INFO.title, 'Aspiring Full-Stack Developer');
  assert.equal(PERSONAL_INFO.location, 'Dolakha, Nepal');
  assert.equal(PERSONAL_INFO.phone, '+977 9748301007');
  assert.equal(PERSONAL_INFO.email, 'prasantkhadka812@gmail.com');
  assert.ok(!PERSONAL_INFO.email.includes('example.com'));
  assert.equal(PERSONAL_INFO.githubUrl, 'https://github.com/prasant9748301007-cyber');
  assert.equal(PERSONAL_INFO.linkedinUrl, 'https://linkedin.com/in/prasant-khadka-7032bb345');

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
  const emptyErrors = validateContactForm({ name: ' ', email: '', message: '' });
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.message);

  const shortErrors = validateContactForm({
    name: 'A',
    email: 'not-an-email',
    message: 'Too short',
  });
  assert.ok(shortErrors.name);
  assert.ok(shortErrors.email);
  assert.ok(shortErrors.message);

  const longMessageErrors = validateContactForm({
    name: 'Recruiter Name',
    email: 'recruiter@company.com',
    message: 'x'.repeat(2001),
  });
  assert.ok(longMessageErrors.message);

  const validErrors = validateContactForm({
    name: 'Recruiter Name',
    email: 'recruiter@company.com',
    message: 'Hello Prasant, we would like to discuss an IT internship.',
  });
  assert.deepEqual(validErrors, {});
});
