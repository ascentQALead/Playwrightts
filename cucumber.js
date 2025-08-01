// cucumber.js
module.exports = {
  default: {
    require: [
        'features/step-definitions/*.ts'],
    requireModule: ['ts-node/register'],
    format: [
        'json:cucumber-report.json',
        'progress'
    ],
    paths: ['features/**/*.feature']
  }
};
