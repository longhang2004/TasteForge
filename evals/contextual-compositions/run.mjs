// Run from a built checkout. An optional directory selects a separate baseline build.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.argv[2] ?? '.';
const { inspire } = await import(pathToFileURL(resolve(root, 'packages/core/dist/references.js')));
const cases = process.argv[3] ?? 'cases.json';
const readFixture = (file) => JSON.parse(readFileSync(new URL(file, import.meta.url), 'utf8'));
const pairs = readFixture(cases);
const languages = ['en', 'vi'];
const hits = { en: 0, vi: 0 };
const collisions = { en: 0, vi: 0 };
let translationMatches = 0;
const choices = {};
const seeds = 20;
let selectionVersion;
for (const { industry, task, goals } of pairs) {
  assert.equal(goals.length, 2, industry);
  assert.notEqual(goals[0].expected, goals[1].expected, industry);
  const results = [];
  for (const language of languages) {
    const predictions = [];
    for (const { expected, ...translations } of goals) {
      const brief = {
        productType: task,
        industry,
        audience: ['visitors'],
        brandPersonality: ['quiet'],
        goals: [translations[language]],
        existingConstraints: {
          maxComplexity: 'high',
          ...(task === 'portfolio' && { density: 'balanced' }),
        },
        accessibility: { languages: [language] },
      };
      const picks = [];
      const distribution = {};
      for (let seed = 1; seed <= seeds; seed++) {
        const report = inspire(brief, { task, count: 1, seed });
        selectionVersion = report.selectionVersion;
        const id = report.inspirations[0].composition?.id ?? 'none';
        if (id === expected) hits[language]++;
        picks.push(id);
        distribution[id] = (distribution[id] ?? 0) + 1;
      }
      predictions.push(picks);
      const key = [industry, language, expected].join('/');
      assert.ok(!choices[key], `Duplicate fixture: ${key}`);
      choices[key] = distribution;
    }
    collisions[language] += predictions[0].filter((id, i) => id === predictions[1][i]).length;
    results.push(predictions.flat());
  }
  translationMatches += results[0].filter((id, i) => id === results[1][i]).length;
}
const summary = {
  selectionVersion,
  pairs: pairs.length,
  seeds,
  hits,
  collisions,
  translationMatches,
  choicesPerLanguage: pairs.length * 2 * seeds,
};
if (process.argv[4] === '--check') {
  const prefix = cases === 'cases.json' ? '' : 'paraphrases-';
  assert.deepEqual({ summary, choices }, readFixture(prefix + 'candidate.json'));
  const baseline = readFixture(prefix + 'baseline.json').summary;
  assert.equal(summary.choicesPerLanguage, baseline.choicesPerLanguage);
  for (const language of languages) {
    assert.ok(hits[language] > baseline.hits[language], `${language}: check first choices`);
    assert.ok(
      collisions[language] < baseline.collisions[language],
      `${language}: check collisions`,
    );
  }
  console.log(cases, summary);
} else {
  console.log(JSON.stringify({ summary, choices }, null, 2));
}
