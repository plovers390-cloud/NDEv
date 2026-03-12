const {
  ContainerBuilder,
  SectionBuilder,
  ThumbnailBuilder,
  TextDisplayBuilder,
  SeparatorBuilder,
  SeparatorSpacingSize,
  MessageFlags,
  ButtonBuilder,
  ButtonStyle,
  ActionRowBuilder
} = require("discord.js");

module.exports = {
  name: "credit",
  aliases: ["credits"],
  description: "Shows the credits for the bot.",
  category: "Info",
  cooldown: 5,

  run: async (client, message, args, prefix) => {
    const cfg = client.config;
    const botAvatar = client.user.displayAvatarURL({ size: 512 });

    const header = new SectionBuilder()
      .addTextDisplayComponents(
        new TextDisplayBuilder().setContent(
          `## 🌸 ${cfg.botName} — Credits\n\n` +
          `> <:Ndev:1481325704686731354> **Original Developer:** Darky\n` +
          `> <:Nreset:1479861494966391009> **Redesigned by:** Nothing\n\n` +
          `> *I just redesigned the code a little — all original credit goes to **Darky**!*`
        )
      )
      .setThumbnailAccessory(new ThumbnailBuilder().setURL(botAvatar));

    const button = new ButtonBuilder()
      .setLabel("Darky's Server")
      .setStyle(ButtonStyle.Link)
      .setEmoji("🌸")
      .setURL("https://discord.gg/5ncCWGMuCK");

    const row = new ActionRowBuilder().addComponents(button);

    const container = new ContainerBuilder()
      .addSectionComponents(header)
      .addSeparatorComponents(new SeparatorBuilder().setSpacing(SeparatorSpacingSize.Small))
      .addTextDisplayComponents(
        new TextDisplayBuilder().setContent(`*Thank you for using **${cfg.botName}**! 💖*`)
      )
      .addActionRowComponents(row);

    return message.reply({
      components: [container],
      flags: MessageFlags.IsComponentsV2
    });
  },
};
