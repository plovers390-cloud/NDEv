const {
  ContainerBuilder,
  TextDisplayBuilder,
  SeparatorBuilder,
  SeparatorSpacingSize,
  MessageFlags,
  PermissionFlagsBits,
  EmbedBuilder
} = require("discord.js");

module.exports = {
  name: "pause",
  aliases: ["pause"],
  description: `Pause the music`,
  category: "Music",
  cooldown: 5,
  inVc: true,
  sameVc: true,
  premium: false,
  dj: true,

  run: async (client, message, args, prefix, player) => {
    const tick = "<:Ntick1:1479865543438630963>";
    const cross = "<:Ncut:1479865491768999936>";

    if (!player) {
      const embed = new ContainerBuilder().addTextDisplayComponents(
        new TextDisplayBuilder().setContent(`${cross} | No music is playing right now.\nJoin a voice channel and start a song first.`)
      );
      return message.channel.send({ components: [embed], flags: MessageFlags.IsComponentsV2 });
    }

    if (player.paused) {
      const embed = new EmbedBuilder()
        .setColor(client.color)
        .setDescription(`${cross} | The music is already paused.\nUse the \`resume\` command to continue playback.`);
      return message.reply({ embeds: [embed] });
    }

    await player.pause(true);

    const embed = new EmbedBuilder()
      .setColor(client.color)
      .setDescription(`${tick} | Music has been successfully paused.\nUse the \`resume\` command to play it again.`);

    return message.reply({ embeds: [embed] });
  },
};