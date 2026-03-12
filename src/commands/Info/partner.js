const {
  ContainerBuilder,
  TextDisplayBuilder,
  SeparatorBuilder,
  SeparatorSpacingSize,
  MessageFlags,
  Message,
  PermissionFlagsBits,
  ButtonBuilder,
  ButtonStyle,
  ActionRowBuilder
} = require("discord.js");

module.exports = {
  name: "partner",
  aliases: ["sponser"],
  description: "Get Bot Sponsers !!",
  // userPermissions: PermissionFlagsBits.SendMessages,
  // botPermissions: PermissionFlagsBits.SendMessages,
  category: "Info",
  cooldown: 5,

  run: async (client, message, args, prefix) => {
    const button = new ButtonBuilder()
      .setLabel(`Server`)
      .setStyle(ButtonStyle.Link)
      .setEmoji("🌸")
      .setURL(`https://discord.gg/H2bzBdd4`);

    const row = new ActionRowBuilder().addComponents(button);

    const embed = new ContainerBuilder()
      .addTextDisplayComponents(
        new TextDisplayBuilder().setContent(`## 🤝 N.Dev Partners\n\n> **Hidencloud** — Best Premium and Affordable Hosting`)
      )
      .addActionRowComponents(row);

    return message.reply({ components: [embed], flags: MessageFlags.IsComponentsV2 });
  },
};
