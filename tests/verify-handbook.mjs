import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

const testDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(testDirectory, '..');
const handbookPath = path.join(projectRoot, 'index.html');
let assertionCount = 0;

function check(condition, message) {
  assertionCount += 1;
  assert.ok(condition, message);
}

try {
  check(fs.existsSync(handbookPath), 'index.html is missing');

  const html = fs.readFileSync(handbookPath, 'utf8');
  const normalized = html.toLowerCase();

  check((normalized.match(/<main(?:\s|>)/g) ?? []).length === 1, 'expected exactly one <main>');
  check((normalized.match(/<h1(?:\s|>)/g) ?? []).length === 1, 'expected exactly one <h1>');
  check(/<a[^>]+href=["']#main-content["'][^>]*>/.test(normalized), 'missing skip link to #main-content');
  check(/<meta[^>]+name=["']viewport["'][^>]*>/.test(normalized), 'missing viewport metadata');
  check(/@media\s+print/.test(normalized), 'missing print stylesheet');
  check(/prefers-reduced-motion\s*:\s*reduce/.test(normalized), 'missing reduced-motion styles');
  check(/aria-live=["']polite["']/.test(normalized), 'missing polite live region');

  const requiredSectionIds = [
    'answer',
    'decision-ladder',
    'social-pulse',
    'architecture',
    'golden-path',
    'process',
    'contracts',
    'topologies',
    'frameworks',
    'mobile-web',
    'examples',
    'validation',
    'security',
    'knowledge-graphs',
    'sources',
  ];

  const idMatches = [...html.matchAll(/\sid=["']([^"']+)["']/gi)].map((match) => match[1]);
  const idSet = new Set(idMatches);
  check(idMatches.length === idSet.size, 'duplicate HTML id values found');

  for (const id of requiredSectionIds) {
    check(idSet.has(id), `missing required section #${id}`);
  }

  const localTargets = [...html.matchAll(/href=["']#([^"']+)["']/gi)].map((match) => match[1]);
  for (const target of localTargets) {
    check(idSet.has(target), `same-page link points to missing #${target}`);
  }

  const externalLinks = [...html.matchAll(/href=["'](https?:\/\/[^"']+)["']/gi)].map((match) => match[1]);
  check(externalLinks.length >= 30, 'expected at least 30 direct external research links');
  for (const link of externalLinks) {
    check(link.startsWith('https://'), `external link must use HTTPS: ${link}`);
  }

  const requiredDomains = [
    'reddit.com',
    'x.com',
    'linkedin.com',
    'anthropic.com',
    'openai.com',
    'langchain.com',
    'mastra.ai',
    'adk.dev',
    'opentelemetry.io',
    'owasp.org',
    'expo.dev',
    'nextjs.org',
  ];

  for (const domain of requiredDomains) {
    check(externalLinks.some((link) => new URL(link).hostname.endsWith(domain)), `missing direct source link for ${domain}`);
  }

  const requiredPhrases = [
    'practitioner signal',
    'as of 2026-08-08',
    'agent skills',
    'idempotency',
    'human approval',
    'openai agent builder',
    '2026-11-30',
    'graphrag',
  ];

  for (const phrase of requiredPhrases) {
    check(normalized.includes(phrase), `missing required content: ${phrase}`);
  }

  check(/<svg[^>]+role=["']img["']/i.test(html), 'missing accessible architecture SVG');
  check(/<table(?:\s|>)/i.test(html), 'missing framework comparison table');
  check((normalized.match(/data-copy-target=/g) ?? []).length >= 5, 'expected at least five copyable templates');
  check((normalized.match(/type=["']checkbox["']/g) ?? []).length >= 8, 'expected at least eight checklist items');

  console.log(`Verified handbook: ${assertionCount} assertions passed`);
} catch (error) {
  console.error(`Handbook verification failed after ${assertionCount} assertion(s): ${error.message}`);
  process.exitCode = 1;
}
