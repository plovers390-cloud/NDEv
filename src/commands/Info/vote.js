const {
  ContainerBuilder,
  TextDisplayBuilder,
  SeparatorBuilder,
  SeparatorSpacingSize,
  MessageFlags,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  EmbedBuilder
} = require("discord.js");

module.exports = {
  name: "vote",
  aliases: ["v"],
  description: "Vote for the bot",
  category: "Info",
  run: async (client, message, args, prefix) => {
    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setLabel("DBL")
        .setStyle(ButtonStyle.Link)
        .setURL(`https://discord.gg/HcgePb89Bs`),
      new ButtonBuilder()
        .setLabel("Support")
        .setStyle(ButtonStyle.Link)
        .setURL(`https://discord.gg/HcgePb89Bs`)
    );
    const embed = new ContainerBuilder()
      .addTextDisplayComponents(
        new TextDisplayBuilder().setContent(
          `## 🗳️ Vote for N.Dev!\n\n> Vote for N.Dev to support its growth and development! Help us bring new features and improvements to this amazing bot that enhances your Discord experience. Your votes make a difference!`
        )
      );

    return message.reply({ components: [embed, row], flags: MessageFlags.IsComponentsV2 });
  },
};
