const {
  EmbedBuilder,
} = require("discord.js");

const TwentyFourSevenSchema = require("../../models/TwentyFourSevenSchema");

module.exports = {
  name: "24-7",
  aliases: ["247", "24/7"],
  description: "Toggle 24/7 mode — bot stays in voice channel even when queue ends.",
  category: "Music",
  cooldown: 10,
  inVc: true,
  sameVc: false,
  premium: true,

  run: async (client, message, args, prefix) => {
    const tick = "<:Ntick1:1479865491768999936>";
    const cross = "<:Ncut:1479865491768999936>";
    const sub = args[0]?.toLowerCase();

    if (!sub || !["enable", "disable"].includes(sub)) {
      const embed = new EmbedBuilder()
        .setColor(client.color)
        .setDescription(
          `${cross} | Please provide a valid subcommand.\n\n` +
          `> \`${prefix}24-7 enable\` — Keep the bot in VC 24/7\n` +
          `> \`${prefix}24-7 disable\` — Turn off 24/7 mode`
        );
      return message.reply({ embeds: [embed] });
    }

    if (sub === "enable") {
      const voiceChannel = message.member.voice.channel;

      const existing = await TwentyFourSevenSchema.findOne({ guildId: message.guild.id });
      if (existing) {
        const embed = new EmbedBuilder()
          .setColor(client.color)
          .setDescription(`${cross} | 24/7 mode is already **enabled** in this server.`);
        return message.reply({ embeds: [embed] });
      }

      await TwentyFourSevenSchema.create({
        guildId: message.guild.id,
        textId: message.channel.id,
        voiceId: voiceChannel.id,
      });

      // If no player exists, create one so bot joins and stays
      let player = client.manager.players.get(message.guild.id);
      if (!player) {
        player = client.manager.createConnection({
          guildId: message.guild.id,
          voiceChannel: voiceChannel.id,
          textChannel: message.channel.id,
          deaf: true,
        });
      }

      const embed = new EmbedBuilder()
        .setColor(client.color)
        .setDescription(
          `${tick} | **24/7 mode enabled!**\n\n` +
          `> The bot will now stay in <#${voiceChannel.id}> even when the queue ends.\n` +
          `> Use \`${prefix}24-7 disable\` to turn it off.`
        );
      return message.reply({ embeds: [embed] });
    }

    if (sub === "disable") {
      const existing = await TwentyFourSevenSchema.findOne({ guildId: message.guild.id });
      if (!existing) {
        const embed = new EmbedBuilder()
          .setColor(client.color)
          .setDescription(`${tick} | 24/7 mode is not enabled in this server.`);
        return message.reply({ embeds: [embed] });
      }

      await TwentyFourSevenSchema.deleteOne({ guildId: message.guild.id });

      const embed = new EmbedBuilder()
        .setColor(client.color)
        .setDescription(
          `${tick} | **24/7 mode disabled!**\n\n` +
          `> The bot will now leave the voice channel when the queue ends.`
        );
      return message.reply({ embeds: [embed] });
    }
  },
};
