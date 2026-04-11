const ora = require("ora");
const chalk = require("chalk");
const fetch = require("node-fetch");

const USERNAME = "armansinghh";

async function fetchJSON(url) {
  const res = await fetch(url, { headers: { "User-Agent": "armansingh-cli" } });
  if (!res.ok) throw new Error(`GitHub API error: ${res.status} on ${url}`);
  return res.json();
}

function getTopLanguages(repos) {
  const counts = {};
  for (const repo of repos) {
    if (repo.language) {
      counts[repo.language] = (counts[repo.language] || 0) + 1;
    }
  }
  return Object.entries(counts)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([lang]) => lang);
}

function accountAge(createdAt) {
  const created = new Date(createdAt);
  const now = new Date();
  const years = now.getFullYear() - created.getFullYear();
  const months = now.getMonth() - created.getMonth();
  const total = years * 12 + months;
  if (total < 12) return `${total} months`;
  const y = Math.floor(total / 12);
  const m = total % 12;
  return m > 0 ? `${y} yr ${m} mo` : `${y} yr`;
}

module.exports = async function () {
  const spinner = ora("Fetching GitHub stats...").start();

  try {
    const [profile, repos] = await Promise.all([
      fetchJSON(`https://api.github.com/users/${USERNAME}`),
      fetchJSON(`https://api.github.com/users/${USERNAME}/repos?per_page=100`),
    ]);

    spinner.succeed("Stats loaded");

    // Derived data
    const topLangs = getTopLanguages(repos);
    const topRepo = repos
      .filter((r) => !r.fork)
      .sort((a, b) => b.stargazers_count - a.stargazers_count)[0];
    const totalStars = repos.reduce((sum, r) => sum + r.stargazers_count, 0);
    const age = accountAge(profile.created_at);

    const line = chalk.dim("─".repeat(40));

    console.log(chalk.bold.cyan("\n📊  GitHub Stats\n"));
    console.log(line);

    const row = (label, value) =>
      console.log(`  ${chalk.dim(label.padEnd(18))} ${chalk.white(value)}`);

    row("Name", profile.name || profile.login);
    row("Username", `@${profile.login}`);
    row("Followers", profile.followers);
    row("Following", profile.following);
    row("Public Repos", profile.public_repos);
    row("Total Stars", totalStars || "0");
    row("Coding Since", age);

    if (topLangs.length) {
      row("Top Languages", topLangs.join("  ·  "));
    }

    if (topRepo) {
      row("Top Repo", `${topRepo.name} ⭐ ${topRepo.stargazers_count}`);
    }

    row("Profile", profile.html_url);

    if (profile.bio) {
      console.log();
      console.log(`  ${chalk.italic.dim(profile.bio)}`);
    }

    console.log(line);
    console.log();
  } catch (err) {
    spinner.fail("Couldn't fetch stats");
    console.log(chalk.red(`  Error: ${err.message}\n`));
  }
};