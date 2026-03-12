const {
  ContainerBuilder,
  TextDisplayBuilder,
  SeparatorBuilder,
  SeparatorSpacingSize,
  MessageFlags,
  ActionRowBuilder,
  ButtonBuilder,
  ButtonStyle,
  EmbedBuilder
} = require("discord.js");
const NoPrefix = require("../../models/NoPrefixRedemption");

module.exports = {
  name: "sendnoprefix",
  aliases: ["npbutton"],
  category: "owner",

  run: async (client, message) => {
    if (message.author.id !== "584926650492387351") return;

    const channel = message.guild.channels.cache.get("1477695105044320338");
    if (!channel) return message.reply("Channel not found.");

    // ======= Embed with thumbnail and image =======
    const embed = new EmbedBuilder()
      .setTitle("Claim Your No Prefix Reward!")
      .setDescription(
        "Enjoy **7 days** of No Prefix access to use the bot freely!\n\n" +
        "> You can claim this reward **only once.**\n\n" +
        "> Click the button below to redeem it instantly!"
      )
      .setColor("#f10606")
      .setThumbnail(client.user.displayAvatarURL())
      .setImage("https://cdn.discordapp.com/attachments/1477695105044320338/1481328466799497438/download.jpg?ex=69b2ea24&is=69b198a4&hm=6341fbfcfeae574ded4299591ccc277ead3992aa20236757c78dfe3d1b81e7e9&") // change to your banner
      .setFooter({
        text: "Offered by N.Dev",
        iconURL: client.user.displayAvatarURL(),
      });

    const btn = new ButtonBuilder()
      .setCustomId("redeem_noprefix")
      .setLabel("Redeem No Prefix Access")
      .setStyle(ButtonStyle.Secondary);

    const row = new ActionRowBuilder().addComponents(btn);

    await channel.send({ embeds: [embed], components: [row] });
    await message.reply("No Prefix reward message sent.");

    // ============ Interaction Handler ============
    const collector = channel.createMessageComponentCollector({
      filter: (i) => i.customId === "redeem_noprefix",
    });

    collector.on("collect", async (interaction) => {
      try {
        // Check if user already claimed
        const userData = await NoPrefix.findOne({ userId: interaction.user.id });
        if (userData) {
          const alreadyEmbed = new EmbedBuilder()
            .setColor("#FF0000")
            .setTitle("Already Claimed!")
            .setDescription(
              "You’ve already claimed your **7-day No Prefix** reward!"
            )
            .setThumbnail(interaction.user.displayAvatarURL())
            .setFooter({
              text: "N.Dev Rewards",
              iconURL: client.user.displayAvatarURL(),
            });
          return interaction.reply({ embeds: [alreadyEmbed], ephemeral: true });
        }

        // Create new entry
        const expiryDate = new Date();
        expiryDate.setDate(expiryDate.getDate() + 7);

        await NoPrefix.create({
          userId: interaction.user.id,
          expiresAt: expiryDate,
        });

        const successEmbed = new EmbedBuilder()
          .setColor("#57F287")
          .setTitle("Reward Redeemed!")
          .setDescription(
            `You’ve successfully activated your **7-day No Prefix** access!\n\n` +
            `> Expires: <t:${Math.floor(
              expiryDate.getTime() / 1000
            )}:R>\n` +
            `> Enjoy using N.Dev freely!`
          )
          .setThumbnail(interaction.user.displayAvatarURL())
          .setImage("https://cdn.discordapp.com/attachments/1477695105044320338/1481328466799497438/download.jpg?ex=69b2ea24&is=69b198a4&hm=6341fbfcfeae574ded4299591ccc277ead3992aa20236757c78dfe3d1b81e7e9&") // success banner
          .setFooter({
            text: "N.Dev Premium Access",
            iconURL: client.user.displayAvatarURL(),
          });

        await interaction.reply({ embeds: [successEmbed], ephemeral: true });
      } catch (err) {
        console.error(err);
        await interaction.reply({
          content: "⚠️ Something went wrong while redeeming your reward.",
          ephemeral: true,
        });
      }
    });
  },
};
