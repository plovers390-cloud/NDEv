const {
  ContainerBuilder,
  TextDisplayBuilder,
  SeparatorBuilder,
  SeparatorSpacingSize,
  MessageFlags,
  Message,
  PermissionFlagsBits,
  EmbedBuilder
} = require("discord.js");

module.exports = {
  name: "remove",
  description: `Remove a Song From The Queue!`,
  // userPermissions: PermissionFlagsBits.SendMessages,
  // botPermissions: PermissionFlagsBits.SendMessages,
  category: "Music",
  cooldown: 5,
  inVc: true,
  sameVc: true,
  voteOnly: false,
  premium: false,
  dj: true,
  run: async (client, message, args, prefix, player) => {
    if (!player) {
      const embed = new EmbedBuilder()
        .setDescription("<:Ncut:1479865491768999936> | No Player Found For This Guild!")
        .setColor(client.config.color);
      return message.channel.send({ embeds: [embed] });
    }

    if (!args[0]) {
      return message.channel.send({
        embeds: [
          new EmbedBuilder()
            .setColor(client.color)
            .setDescription(
              `Use the command again, and this time provide me the position of the song you want to remove.`
            ),
        ],
      });
    }
    if (isNaN(args[0]) || args[0] > player.queue.length || args[0] <= 0) {
      const embed = new ContainerBuilder().addTextDisplayComponents(
        new TextDisplayBuilder().setContent(`<:Ncut:1479865491768999936> | Invalid song position.`)
      );
      return message.channel.send({
        components: [embed],
        flags: MessageFlags.IsComponentsV2
      });
    }
    player.queue.remove(args[0] - 1);
    const success = new ContainerBuilder().addTextDisplayComponents(
        new TextDisplayBuilder().setContent(`<:Ntick1:1479865543438630963> | Removed song **${args[0]}** from the queue.`)
      );
    return message.channel.send({
      components: [success],
      flags: MessageFlags.IsComponentsV2
    });
  },
};
