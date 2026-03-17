const chalk = require("chalk");
const figlet = require("figlet");
const boxen = require("boxen");

function showBanner() {
  const text = figlet.textSync("ARMAN", { horizontalLayout: "full" });

  console.log(
    boxen(chalk.green(text), {
      padding: 1,
      borderStyle: "round",
    })
  );
}

module.exports = { showBanner };