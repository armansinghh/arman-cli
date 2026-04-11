#!/usr/bin/env node

const inquirer = require("inquirer");

const about = require("../commands/about");
const projects = require("../commands/projects");
const contact = require("../commands/contact");
const stats = require("../commands/stats");
const help = require("../commands/help");
const { showBanner } = require("../utils/ui");

const chalk = require("chalk");

const arg = process.argv[2];

const COMMANDS = ["about", "projects", "contact", "stats", "help"];

async function run() {
  showBanner();

  // Direct command mode
  if (arg) {
    if (arg === "about") return about();
    if (arg === "projects") return await projects();
    if (arg === "contact") return contact();
    if (arg === "stats") return await stats();
    if (arg === "help") return help();

    console.log(chalk.red(`\n❌ Unknown command: "${arg}"`));
    console.log(chalk.dim(`Available commands: ${COMMANDS.join(", ")}\n`));
    return;
  }

  // Interactive looping menu
  let running = true;
  while (running) {
    console.log(); // spacing between loops

    const { choice } = await inquirer.prompt([
      {
        type: "list",
        name: "choice",
        message: chalk.cyan("What do you want to explore?"),
        choices: [
          { name: "👤  About", value: "About" },
          { name: "🚀  Projects", value: "Projects" },
          { name: "📊  GitHub Stats", value: "Stats" },
          { name: "📫  Contact", value: "Contact" },
          { name: "❓  Help", value: "Help" },
          new inquirer.Separator(),
          { name: "👋  Exit", value: "Exit" },
        ],
      },
    ]);

    console.log(); // spacing before output

    switch (choice) {
      case "About":
        about();
        break;
      case "Projects":
        await projects();
        break;
      case "Stats":
        await stats();
        break;
      case "Contact":
        contact();
        break;
      case "Help":
        help();
        break;
      case "Exit":
        console.log(chalk.cyan("👋  Thanks for stopping by. Have a good one!\n"));
        running = false;
        break;
    }
  }
}

run();