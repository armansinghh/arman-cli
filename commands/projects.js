const ora = require("ora");
const chalk = require("chalk");
const fetch = require("node-fetch");

const USERNAME = "armansinghh";

module.exports = async function () {
  const spinner = ora("Fetching projects from GitHub...").start();

  try {
    const res = await fetch(
      `https://api.github.com/users/${USERNAME}/repos?sort=updated&per_page=6`,
      { headers: { "User-Agent": "armansingh-cli" } }
    );

    if (!res.ok) throw new Error(`GitHub API returned ${res.status}`);

    const repos = await res.json();
    spinner.succeed("Projects loaded");

    if (!repos.length) {
      console.log(chalk.yellow("\n  No public repos found.\n"));
      return;
    }

    console.log(chalk.bold.cyan("\n🚀  Recent Projects\n"));

    repos.forEach((repo, i) => {
      const name = chalk.green(`${i + 1}. ${repo.name}`);
      const desc = repo.description
        ? chalk.white(`   ${repo.description}`)
        : chalk.dim("   No description");
      const lang = repo.language
        ? chalk.magenta(`[${repo.language}]`)
        : chalk.dim("[—]");
      const stars =
        repo.stargazers_count > 0
          ? chalk.yellow(` ⭐ ${repo.stargazers_count}`)
          : "";
      const url = chalk.dim(`   🔗 ${repo.html_url}`);

      console.log(`${name}  ${lang}${stars}`);
      console.log(desc);
      console.log(url);
      console.log();
    });
  } catch (err) {
    spinner.fail("Couldn't fetch projects");
    console.log(chalk.red(`  Error: ${err.message}\n`));
  }
};