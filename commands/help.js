const chalk = require("chalk");

module.exports = function () {
  const line = chalk.dim("─".repeat(40));

  console.log(chalk.bold.cyan("\n❓  Available Commands\n"));
  console.log(line);

  const cmds = [
    ["about",    "Who I am & what I do"],
    ["projects", "My latest GitHub repos"],
    ["stats",    "GitHub profile stats"],
    ["contact",  "How to reach me"],
    ["help",     "Show this help menu"],
  ];

  cmds.forEach(([cmd, desc]) => {
    console.log(
      `  ${chalk.green(("npx armansingh " + cmd).padEnd(28))} ${chalk.dim(desc)}`
    );
  });

  console.log(line);
  console.log(
    `\n  ${chalk.dim("Or just run")} ${chalk.cyan("npx armansingh")} ${chalk.dim("for interactive mode.")}\n`
  );
};