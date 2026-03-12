const {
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
    if (message.deletable) await message.delete().catch(() => { });

    const amount = parseInt(args[0]);
    if (!amount || isNaN(amount) || amount < 1 || amount > 9999) {
      const errorMsg = new ContainerBuilder().addTextDisplayComponents(
        new TextDisplayBuilder().setContent("<:Ncut:1479865491768999936> Please provide a number between 1 and 9999.")
      );
      return message.channel.send({
        components: [errorMsg],
        flags: MessageFlags.IsComponentsV2
      }).then(msg => setTimeout(() => msg.delete().catch(() => { }), 4000));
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
        new TextDisplayBuilder().setContent("<:Ntick1:1479865543438630963> Deleted **" + deleted + "** messages.")
      );
      return message.channel.send({
        components: [successMsg],
        flags: MessageFlags.IsComponentsV2
      }).then(msg => setTimeout(() => msg.delete().catch(() => { }), 4000));
    } catch (e) {
      console.error(e);
      return message.channel.send("<:Ncut:1479865491768999936> An error occurred while purging messages.");
    }
  },
};
