const {
  EmbedBuilder,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  StringSelectMenuBuilder,
} = require("discord.js");
const setup = require("../models/SetupSchema.js");

const updateMessage = async (player, client, track) => {
  const updateData = await setup.findOne({ guildId: player.guildId });
  if (updateData) {
    try {
      const channel = await client.channels.fetch(updateData.channelId);
      const message = await channel.messages.fetch(updateData.messageId);
      const title = track
        ? `>>>**Now Playing**: **[${
            track.title.length > 50
              ? track.title.slice(0, 50) + "..."
              : track.title || "Unknown Track"
          }](${client.config.ssLink})**\n**Requestor**: ${
            track.requester || "**N.Dev**"
          } `
        : "__**Join a Voice Channel & Request a Song**__\n**Elevate Your Music Experience with N.Dev**: Join Vc & Request a Song. We are here to Deliver The High Quality Music For You!";

      let embedl = new EmbedBuilder()
        .setColor(client.color)
        .setImage(`https://cdn.discordapp.com/attachments/1477693783691759746/1481309435581431928/download.gif?ex=69b2d86a&is=69b186ea&hm=42d74a034dd0b67e92be771de8766746cbfc7f667d814b58ccddbdfe773d7d5c&`)

      let embed = new EmbedBuilder()
        .setColor(client.color)
        .setDescription(title)
        .setImage(`${client.config.setupBgLink}`)
        .setAuthor({
          name: `N.Dev - Requests`,
          iconURL: message.guild.iconURL({ dynamic: true }),
        })
        .setFooter({
          text: `| Thanks for choosing ${client.user.username}`,
          iconURL: `https://cdn.discordapp.com/attachments/1477693783691759746/1481309435581431928/download.gif?ex=69b2d86a&is=69b186ea&hm=42d74a034dd0b67e92be771de8766746cbfc7f667d814b58ccddbdfe773d7d5c&`,
        });

      const filterRow = new ActionRowBuilder().addComponents(
        new StringSelectMenuBuilder()
          .setCustomId("filterSelect")
          .setPlaceholder("Select a filter")
          .addOptions(
            {
              label: "Bass Boost",
              description: "Apply a bass boost filter",
              value: "bassboost",
              emoji: "•",
            },
            {
              label: "Nightcore",
              description: "Apply a nightcore filter",
              value: "nightcore",
              emoji: "•",
            },
            {
              label: "Vaporwave",
              description: "Apply a vaporwave filter",
              value: "vaporwave",
              emoji: "•",
            },
            {
              label: "Tremolo",
              description: "Apply a tremolo filter",
              value: "tremolo",
              emoji: "•",
            },
            {
              label: "Vibrato",
              description: "Apply a vibrato filter",
              value: "vibrato",
              emoji: "•",
            },
            {
              label: "Karaoke",
              description: "Apply a karaoke filter",
              value: "karaoke",
              emoji: "•",
            },
            {
              label: "Distortion",
              description: "Apply a distortion filter",
              value: "distortion",
              emoji: "•",
            },
            {
              label: "None",
              description: "Remove all filters",
              value: "none",
              emoji: "•",
            }
          )
      );

      const row = new ActionRowBuilder()
        .addComponents(
        new ButtonBuilder()
          .setCustomId("setup_vol+")
          .setLabel("Vol+")
          .setStyle(ButtonStyle.Success)
        )
        .addComponents(
        new ButtonBuilder()
          .setCustomId("setup_pause")
          .setLabel(!player.paused ? "Resume" : "Pause")
          .setStyle(ButtonStyle.Primary)
        )
        .addComponents(
         new ButtonBuilder()
           .setCustomId("setup_skip")
           .setLabel("Skip")
           .setStyle(ButtonStyle.Secondary)
        )
        .addComponents(
        new ButtonBuilder()
          .setCustomId("setup_vol-")
          .setLabel("Vol-")
          .setStyle(ButtonStyle.Danger)
        );

      const row2 = new ActionRowBuilder()
        .addComponents(
        new ButtonBuilder()
          .setCustomId("setup_shuffle")
          .setLabel("Shuffle")
          .setStyle(ButtonStyle.Success)
        )
        .addComponents(
        new ButtonBuilder()
          .setCustomId("setup_replay")
          .setLabel("Replay")
          .setStyle(ButtonStyle.Primary)
        )
        .addComponents(
        new ButtonBuilder()
          .setCustomId("setup_clear")
          .setLabel("Clear")
          .setStyle(ButtonStyle.Secondary)
        )
        .addComponents(
        new ButtonBuilder()
          .setCustomId("setup_stop")
          .setLabel("X")
          .setStyle(ButtonStyle.Danger)
        )
      await message.edit({
        embeds: [embedl, embed],
        components: [filterRow, row, row2],
      });
    } catch (error) {
      console.error("Error editing message:", error);
    }
  }
};

module.exports = updateMessage;
