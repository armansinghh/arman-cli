const chalk = require("chalk");
const boxen = require("boxen");

module.exports = function () {
  const content = [
    chalk.bold.white("Arman Singh"),
    chalk.dim("AI & Data Science Student\n"),
    chalk.white("Passionate about building real-world applications"),
    chalk.white("that sit at the intersection of ML and great UX.\n"),
    `${chalk.cyan("Tech")}    React · TypeScript · Python · ML Systems`,
    `${chalk.cyan("Now")}     Building buzz-social, handwriting to text model`,
    `${chalk.cyan("Open to")} Internships · Collabs · Cool projects`,
  ].join("\n");

  console.log(
    boxen(content, {
      padding: 1,
      margin: { top: 0, bottom: 1, left: 1, right: 1 },
      borderStyle: "round",
      borderColor: "cyan",
    })
  );
};