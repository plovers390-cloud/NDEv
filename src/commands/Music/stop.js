const {
  ContainerBuilder,
  TextDisplayBuilder,
  MessageFlags,
  EmbedBuilder
} = require("discord.js");

module.exports = {
  name: "stop",
  description: "Stops the player and clears the queue.",
  category: "Music",
  cooldown: 5,
  inVc: true,
  sameVc: true,
  dj: true,

  run: async (client, message, args, prefix, player) => {
    if (!player) {
      const errorEmbed = new EmbedBuilder()
        .setDescription("<:Ncut:1479865491768999936> No active player found in this server.")
        .setColor(client.color);
      return message.channel.send({ embeds: [errorEmbed] });
    }

    player.setLoop("none");
    player.isAutoplay = false;
    player.queue.clear();

    const nowPlayingMessage = player.data.nplaying;
    if (nowPlayingMessage) {
      const channel = client.channels.cache.get(nowPlayingMessage.channelId);
      if (channel) {
        const msg = await channel.messages.fetch(nowPlayingMessage.id).catch(() => null);
        if (msg && msg.deletable) {
          await msg.delete().catch(() => { });
        }
      }
      delete player.data.nplaying;
    }

    if (player.queue.size === 0) {
      await client.destroyPlayerSafely(player.guildId);
    } else {
      player.stop();
    }

    const successEmbed = new EmbedBuilder()
      .setColor(client.color)
      .setDescription("<:Ntick1:1479865543438630963> Music playback has been **stopped** and the queue has been **cleared**.")
      .setFooter({
        text: "Thank you for using Mili! Feel free to queue more tracks anytime.",
        iconURL: client.user.displayAvatarURL()
      });

    return message.reply({ embeds: [successEmbed] });
  }
};