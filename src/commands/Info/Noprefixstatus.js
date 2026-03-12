const {
  ContainerBuilder,
  TextDisplayBuilder,
  SeparatorBuilder,
  SeparatorSpacingSize,
  MessageFlags
} = require("discord.js");
const noPrefix = require("../../models/NoPrefixSchema.js");

module.exports = {
  name: "npstatus",
  aliases: ["nps", "checknp","np status","noprefixstatus","noprefixst"],
  description: "Check if a user has NoPrefix status",
  category: "Info",
  ownerOnly: false,

  run: async (client, message, args) => {
    let user =
      message.mentions.users.first() ||
      (args[0] && !isNaN(args[0]) && await client.users.fetch(args[0]).catch(() => null)) ||
      message.author;

    if (!user)
      return message.channel.send({
        components: [
          new ContainerBuilder().addTextDisplayComponents(
            new TextDisplayBuilder().setContent("Please mention a valid user or provide a valid ID.")
          ),
        ],
        flags: MessageFlags.IsComponentsV2,
      });

    const data = await noPrefix.findOne({ userId: user.id });
    if (!data)
      return message.channel.send({
        components: [
          new ContainerBuilder().addTextDisplayComponents(
            new TextDisplayBuilder().setContent(` <:Ncut:1479865491768999936> <@${user.id}> does not have NoPrefix access.`)
          ),
        ],
        flags: MessageFlags.IsComponentsV2,
      });

    const remaining = data.expireAt ? data.expireAt - Date.now() : null;
    if (remaining !== null && remaining <= 0) {
      await noPrefix.findOneAndDelete({ userId: user.id });
      return message.channel.send({
        components: [
          new ContainerBuilder().addTextDisplayComponents(
            new TextDisplayBuilder().setContent(` <:Ncut:1479865491768999936> <@${user.id}>'s NoPrefix access has expired.`)
          ),
        ],
        flags: MessageFlags.IsComponentsV2,
      });
    }

    const embed = new ContainerBuilder()
      .addTextDisplayComponents(
        new TextDisplayBuilder().setContent(
          `## <:Nfire:1479860320263733300> NoPrefix Status\n\n**User:** <@${user.id}>\n**Status:** <:Ntick1:1479865543438630963> Active\n**Expires:** ${
            remaining ? formatDuration(remaining) : "Unlimited"
          }`
        )
      );

    return message.channel.send({ components: [embed], flags: MessageFlags.IsComponentsV2 });
  },
};

function formatDuration(ms) {
  const parts = [
    { label: "y", value: Math.floor(ms / 31557600000) },
    { label: "w", value: Math.floor(ms / 604800000) % 52 },
    { label: "d", value: Math.floor(ms / 86400000) % 7 },
    { label: "h", value: Math.floor(ms / 3600000) % 24 },
    { label: "m", value: Math.floor(ms / 60000) % 60 },
    { label: "s", value: Math.floor(ms / 1000) % 60 },
  ];
  return parts.filter((p) => p.value).map((p) => `${p.value}${p.label}`).join(", ") || "0s";
}