import test from 'node:test';
import assert from 'node:assert/strict';
import {
  ABOUT_INFO,
  EDUCATION_INFO,
  NAV_LINKS,
  PERSONAL_INFO,
  PROJECTS,
  SKILL_CATEGORIES,
} from '../src/data/portfolio.js';
import { validateContactForm } from '../src/utils/validation.js';

test('personal information and navigation links are configured', () => {
  assert.equal(PERSONAL_INFO.name, 'Prasant Khadka');
  assert.equal(PERSONAL_INFO.title, 'Aspiring Full-Stack Developer');
  assert.match(PERSONAL_INFO.githubUrl, /^https:\/\/github\.com\/prasant9748301007-cyber$/);
  assert.ok(NAV_LINKS.length >= 6);
  for (const link of NAV_LINKS) {
    assert.ok(link.href.startsWith('#'));
    assert.ok(link.label.length > 0);
  }
});

test('projects preserve priority order and valid repository links', () => {
  assert.equal(PROJECTS[0].id, 'clipfetch');
  assert.equal(PROJECTS[1].id, 'hamrobio');
  assert.equal(PROJECTS[1].status, 'In Progress');
  assert.equal(PROJECTS[2].id, 'student-management-system');

  for (const project of PROJECTS) {
    assert.ok(project.name.length > 0);
    assert.ok(project.description.length > 20);
    assert.ok(project.technologies.length > 0);
    assert.match(project.githubUrl, /^https:\/\/github\.com\/prasant9748301007-cyber\//);
  }
});

test('skills and education contain verified entries', () => {
  assert.equal(SKILL_CATEGORIES.length, 4);
  for (const group of SKILL_CATEGORIES) {
    assert.ok(group.category.length > 0);
    assert.ok(group.items.length > 0);
  }
  assert.match(EDUCATION_INFO.degree, /Bachelor of Information Technology \(BIT\)/);
  assert.ok(ABOUT_INFO.paragraphs.length >= 2);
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

  const validErrors = validateContactForm({
    name: 'Recruiter Name',
    email: 'recruiter@company.com',
    message: 'Hello Prasant, we would like to discuss an IT internship.',
  });
  assert.deepEqual(validErrors, {});
});
