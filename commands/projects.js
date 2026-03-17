const ora = require("ora");

module.exports = async function () {
  const spinner = ora("Fetching projects...").start();

  await new Promise((res) => setTimeout(res, 1500)); // fake delay

  spinner.succeed("Projects loaded");

  console.log(`
🚀 Projects:

1. Freshstart AI
2. Spotify Activity Tracker
3. E-commerce Simulation
`);
};