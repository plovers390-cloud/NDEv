const {
  MessageFlags,
  ButtonStyle,
  ButtonBuilder,
  ActionRowBuilder,
  EmbedBuilder
} = require("discord.js");

module.exports = {
  name: "invite",
  aliases: ["inv"],
  description: "invite me",
  category: "Info",
  cooldown: 5,

  run: async (client, message, args, prefix) => {
    const embed = new ContainerBuilder()
      .addTextDisplayComponents(
        new TextDisplayBuilder().setContent(
          `## <:Nmusic:1481289476759355573> Invite N.Dev\n\n> Invite me to your server for **high-quality music!**`
        )
      );

    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setLabel("Invite Mili")
        .setStyle(ButtonStyle.Link)
        .setURL(client.config.invite),
      new ButtonBuilder()
        .setLabel("Support Server")
        .setStyle(ButtonStyle.Link)
        .setURL(client.config.ssLink)
    );

    message.reply({
      components: [embed, row],
      flags: MessageFlags.IsComponentsV2
    });
  },
};
