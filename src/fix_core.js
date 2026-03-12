const fs = require('fs');

const filesToFix = [
    {
        path: "E:/MiliMusic_Bot/Mili-bot/src/commands/Info/invite.js",
        content: `const {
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
    const embed = new EmbedBuilder()
      .setColor("#ff0000")
      .setTitle("Invite N.Dev to Your Server!")
      .setDescription("Invite me to your server for **high-quality music!**")
      .setImage("https://cdn.discordapp.com/attachments/1477693783691759746/1481309435581431928/download.gif?ex=69b2d86a&is=69b186ea&hm=42d74a034dd0b67e92be771de8766746cbfc7f667d814b58ccddbdfe773d7d5c&");

    const row = new ActionRowBuilder().addComponents(
      new ButtonBuilder()
        .setLabel("Invite N.Dev")
        .setStyle(ButtonStyle.Link)
        .setURL(client.config.invite),
      new ButtonBuilder()
        .setLabel("Support Server")
        .setStyle(ButtonStyle.Link)
        .setURL(client.config.ssLink)
    );

    message.reply({ 
      embeds: [embed], 
      components: [row]
    });
  },
};`
    },
    {
        path: "E:/MiliMusic_Bot/Mili-bot/src/commands/Music/stop.js",
        content: `const {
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
        .setDescription("❌ No active player found in this server.")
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
          await msg.delete().catch(() => {});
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
      .setDescription("✅ Music playback has been **stopped** and the queue has been **cleared**.")
      .setFooter({
        text: "Thank you for using Mili! Feel free to queue more tracks anytime.",
        iconURL: client.user.displayAvatarURL()
      });

    return message.channel.send({ embeds: [successEmbed] });
  }
};`
    },
    {
        path: "E:/MiliMusic_Bot/Mili-bot/src/commands/Purge/purge.js",
        content: `const {
  ContainerBuilder,
  TextDisplayBuilder,
  MessageFlags,
  PermissionsBitField
} = require("discord.js");

module.exports = {
  name: "purge",
  aliases: ["clear"],
  description: "Delete a specific number of messages (max 9999)",
  category: "Purge",
  userPermissions: [PermissionsBitField.Flags.ManageMessages],
  botPermissions: [PermissionsBitField.Flags.ManageMessages],
  cooldowns: 5,

  run: async (client, message, args) => {
    if (message.deletable) await message.delete().catch(() => {});

    const amount = parseInt(args[0]);
    if (!amount || isNaN(amount) || amount < 1 || amount > 9999) {
      const errorMsg = new ContainerBuilder().addTextDisplayComponents(
        new TextDisplayBuilder().setContent("❌ Please provide a number between 1 and 9999.")
      );
      return message.channel.send({
        components: [errorMsg],
        flags: MessageFlags.IsComponentsV2
      }).then(msg => setTimeout(() => msg.delete().catch(() => {}), 4000));
    }

    let deleted = 0;
    let remaining = amount;
    
    try {
      while (remaining > 0) {
        const toDelete = remaining > 100 ? 100 : remaining;
        const fetched = await message.channel.messages.fetch({ limit: toDelete });
        const bulk = await message.channel.bulkDelete(fetched, true).catch(() => null);
        if (!bulk) break;
        deleted += bulk.size;
        remaining -= toDelete;
        if (bulk.size < toDelete) break;
      }

      const successMsg = new ContainerBuilder().addTextDisplayComponents(
        new TextDisplayBuilder().setContent("✅ Deleted **" + deleted + "** messages.")
      );
      return message.channel.send({
        components: [successMsg],
        flags: MessageFlags.IsComponentsV2
      }).then(msg => setTimeout(() => msg.delete().catch(() => {}), 4000));
    } catch (e) {
      console.error(e);
      return message.channel.send("❌ An error occurred while purging messages.");
    }
  },
};`
    }
];

filesToFix.forEach(f => {
    fs.writeFileSync(f.path, f.content);
    console.log("Fixed: " + f.path);
});
