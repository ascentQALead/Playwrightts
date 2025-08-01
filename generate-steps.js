const fs = require('fs');
const path = require('path');

const featurePath = './features/ascent.feature'; // <- Update this path
const outputPath = './features/step-definitions/ascent.steps.ts';

function extractStepsFromFeature(content) {
  const stepRegex = /^\s*(Given|When|Then|And|But)\s+(.+)$/gm;
  const matches = new Set();
  let match;

  while ((match = stepRegex.exec(content)) !== null) {
    // Replace variables like <username> or quoted text with regex
    let step = match[2]
      .replace(/<[^>]+>/g, '(.*)')
      .replace(/"[^"]*"/g, '(.*)')
      .trim();
    matches.add(`${match[1]}('${step}')`);
  }

  return Array.from(matches);
}

function generateStepDefs(steps) {
  return `import { Given, When, Then } from '@cucumber/cucumber';\n\n` +
    steps.map(s => {
      return `${s}, async function () {\n  // TODO: implement step\n});\n`;
    }).join('\n');
}

function run() {
  if (!fs.existsSync(featurePath)) {
    console.error(`Feature file not found at ${featurePath}`);
    process.exit(1);
  }

  const content = fs.readFileSync(featurePath, 'utf8');
  const steps = extractStepsFromFeature(content);
  const code = generateStepDefs(steps);

  fs.mkdirSync(path.dirname(outputPath), { recursive: true });
  fs.writeFileSync(outputPath, code);

  console.log(`✅ Step definitions written to ${outputPath}`);
}

run();
