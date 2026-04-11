const chalk = require("chalk");
const boxen = require("boxen");

module.exports = function () {
  const content = [
    chalk.bold.white("Let's connect 👋\n"),
    `${chalk.green("GitHub")}     https://github.com/armansinghh`,
    `${chalk.green("Portfolio")}  https://armansingh.me`,
    `${chalk.green("Email")}      armansingh6692@gmail.com`,
  ].join("\n");

  console.log(
    boxen(content, {
      padding: 1,
      margin: { top: 0, bottom: 1, left: 1, right: 1 },
      borderStyle: "round",
      borderColor: "green",
    })
  );
};