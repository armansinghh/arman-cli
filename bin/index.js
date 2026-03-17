#!/usr/bin/env node

const inquirer = require("inquirer");

const about = require("../commands/about");
const projects = require("../commands/projects");
const contact = require("../commands/contact");
const stats = require("../commands/stats");
const { showBanner } = require("../utils/ui");

const arg = process.argv[2];

async function run() {
  showBanner();

  //direct command mode
  if (arg) {
    if (arg === "about") return about();
    if (arg === "projects") return projects();
    if (arg === "contact") return contact();
    if (arg === "stats") return stats();

    console.log("❌ Unknown command");
    return;
  }

  //interactive mode
  const answer = await inquirer.prompt([
    {
      type: "list",
      name: "choice",
      message: "What do you want to explore?",
      choices: ["About", "Projects", "Contact", "Exit"],
    },
  ]);

  switch (answer.choice) {
    case "About":
      about();
      break;
    case "Projects":
      projects();
      break;
    case "Contact":
      contact();
      break;
    default:
      console.log("👋 Goodbye!");
  }
}

run();