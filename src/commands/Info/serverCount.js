const {
  ContainerBuilder,
  TextDisplayBuilder,
  SeparatorBuilder,
  SeparatorSpacingSize,
  MessageFlags
} = require("discord.js");

module.exports = {
  name: "servercount",
  aliases: ["sc", "servers","svs"],
  description: "Shows how many servers the bot is in.",
  category: "Info",

  run: async (client, message, args, prefix) => {
    const embed = new ContainerBuilder()
      .addTextDisplayComponents(
        new TextDisplayBuilder().setContent(
          `## <:Nstats:1480089421767376906> Server Count\n\n> I am currently in **${client.guilds.cache.size.toLocaleString()}** servers.`
        )
      );

    return message.channel.send({ embeds: [embed] });
  }
};