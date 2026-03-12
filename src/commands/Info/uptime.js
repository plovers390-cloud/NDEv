const {
  ContainerBuilder,
  TextDisplayBuilder,
  SeparatorBuilder,
  SeparatorSpacingSize,
  MessageFlags,
  Message,
  PermissionFlagsBits
} = require("discord.js");

module.exports = {
  name: "uptime",
  aliases: ["up"],
  description: "Get Bot Real uptime !!",
  // userPermissions: PermissionFlagsBits.SendMessages,
  // botPermissions: PermissionFlagsBits.SendMessages,
  category: "Info",
  cooldown: 5,

  run: async (client, message, args, prefix) => {
    const duration = Math.round((Date.now() - client.uptime) / 1000);
    const embed = new ContainerBuilder()
      .addTextDisplayComponents(
        new TextDisplayBuilder().setContent(`## 🟢 Uptime\n\n> I am online from <t:${duration}:R>`)
      );
    return message.channel.send({ components: [embed], flags: MessageFlags.IsComponentsV2 });
  },
};
