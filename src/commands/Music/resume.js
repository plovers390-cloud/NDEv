const {
  ContainerBuilder,
  TextDisplayBuilder,
  SeparatorBuilder,
  SeparatorSpacingSize,
  MessageFlags,
  EmbedBuilder
} = require("discord.js");

module.exports = {
  name: "resume",
  aliases: ["resume"],
  description: `Resume the paused music.`,
  category: "Music",
  cooldown: 5,
  inVc: true,
  sameVc: true,
  dj: true,
  premium: false,

  run: async (client, message, args, prefix, player) => {
    const tick = "<:Ntick1:1479865543438630963>";
    const cross = "<:Ncut:1479865491768999936>";

    if (!player) {
      const embed = new ContainerBuilder().addTextDisplayComponents(
        new TextDisplayBuilder().setContent(`${cross} | No music is currently playing in this server.\nStart a song to use the resume command.`)
      );
      return message.reply({ components: [embed], flags: MessageFlags.IsComponentsV2 });
    }

    if (!player.paused) {
      const embed = new EmbedBuilder()
        .setColor(client.color)
        .setDescription(`${cross} | The music is already playing.\nUse the \`pause\` command if you want to stop temporarily.`);
      return message.reply({ embeds: [embed] });
    }

    await player.pause(false);

    const embed = new ContainerBuilder().addTextDisplayComponents(
        new TextDisplayBuilder().setContent(`${tick} | Music playback has been resumed.\nSit back and enjoy the vibe!`)
      );

    return message.reply({ components: [embed], flags: MessageFlags.IsComponentsV2 });
  },
};