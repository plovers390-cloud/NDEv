const { readdirSync } = require("fs");
const { white, green } = require("chalk");
const { WebhookClient, EmbedBuilder } = require("discord.js");

module.exports = async (client) => {
  // Create webhook client (only if URL is configured)
  const webhook = client.config.cmd_log
    ? new WebhookClient({ url: client.config.cmd_log })
    : null;

  try {
    // Load commands dynamically
    readdirSync("./src/commands/").forEach((dir) => {
      const commands = readdirSync(`./src/commands/${dir}`).filter((f) =>
        f.endsWith(".js")
      );

      for (const cmd of commands) {
        const command = require(`../commands/${dir}/${cmd}`);
        if (command.name) {
          client.mcommands.set(command.name, command);
        } else {
          console.log(`${cmd} is not ready`);
        }
      }
    });

    console.log(
      white("[") + green("INFO") + white("] ") + green("Command ") + white("Events") + green(" Loaded!")
    );
  } catch (error) {
    console.log(error);
  }
};
