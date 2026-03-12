const {
  ContainerBuilder,
  TextDisplayBuilder,
  SeparatorBuilder,
  SeparatorSpacingSize,
  MessageFlags,
  PermissionsBitField,
  EmbedBuilder
} = require("discord.js");

module.exports = {
  name: "join",
  aliases: ["j"],
  description: `Join the bot to your voice channel.`,
  category: "Music",
  cooldown: 5,
  inVc: true,
  sameVc: false, // handle kar rahe hai manually
  premium: false,
  dj: true,

  run: async (client, message, args, prefix, player) => {
    const userChannel = message.member.voice?.channel;
    if (!userChannel) {
      return message.reply({
        content: `You must be in a voice channel to use this command.`,
      });
    }

    const me = message.guild.members.me;
    const botChannel = me.voice?.channel;

    const missingPerms = [];
    if (!userChannel.permissionsFor(me).has(PermissionsBitField.Flags.ViewChannel))
      missingPerms.push("ViewChannel");
    if (!userChannel.permissionsFor(me).has(PermissionsBitField.Flags.Connect))
      missingPerms.push("Connect");
    if (!userChannel.permissionsFor(me).has(PermissionsBitField.Flags.Speak))
      missingPerms.push("Speak");

    if (missingPerms.length > 0) {
      return message.reply({
        content: `I don't have permissions: ${missingPerms.join(", ")} in your VC.`,
      });
    }

    if (botChannel) {
      if (botChannel.id === userChannel.id) {
        return message.reply({
          components: [
            new ContainerBuilder().addTextDisplayComponents(
              new TextDisplayBuilder().setContent(`<:Ntick1:1479865491768999936> I'm already connected to **${botChannel.name}**.`)
            ),
          ],
          flags: MessageFlags.IsComponentsV2
        });
      } else {
        return message.reply({
          components: [
            new ContainerBuilder().addTextDisplayComponents(
              new TextDisplayBuilder().setContent(`<:Ntick1:1479865491768999936> I'm already connected to **${botChannel.name}**.`)
            ),
          ],
          flags: MessageFlags.IsComponentsV2
        });
      }
    }

    const node = client.manager.nodeMap?.values().next().value;
    if (!node) {
      return message.reply({
        embeds: [
          new EmbedBuilder()
            .setDescription("<:Ncut:1479865491768999936> No Lavalink nodes are available!")
            .setColor(client.config.color),
        ],
      });
    }

    // Create or get existing player
    let newPlayer = player || client.manager.createConnection({
      guildId: message.guild.id,
      textChannel: message.channel.id,
      voiceChannel: userChannel.id,
      volume: 100,
      deaf: true,
    });

    return message.reply({
      components: [
        new ContainerBuilder().addTextDisplayComponents(
          new TextDisplayBuilder().setContent(`<:Ntick1:1479865543438630963> | Joined **${userChannel.name}** successfully.`)
        ),
      ],
      flags: MessageFlags.IsComponentsV2
    });
  },
};