const {
  ContainerBuilder,
  TextDisplayBuilder,
  SeparatorBuilder,
  SeparatorSpacingSize,
  MessageFlags,
  EmbedBuilder
} = require("discord.js");
const { inspect } = require(`util`);
module.exports = {
    name: "eval",
    aliases: ["jsk","brahmastra"],
    description: "Eval Command",
    // userPermissions: PermissionFlagsBits.SendMessages,
    // botPermissions: PermissionFlagsBits.SendMessages,
    category: "Owner",
    ownerOnly: false,
    run: async (client, message, args, prefix) => {
      let sumant = ['584926650492387351'];
      if (!sumant.includes(message.author.id)) return;
        else{
            if(!args[0])
            {
                const embed = new ContainerBuilder().addTextDisplayComponents(
                    new TextDisplayBuilder().setContent(`⚠️ | Provide me something to evaluate`)
                );
                return message.channel.send({ components : [embed], flags: MessageFlags.IsComponentsV2 });
            }
            let ok;
            try{
                ok = await eval(args.join(' '));
                ok = inspect(ok,{depth : 0});
            } catch(e) { ok = inspect(e,{depth : 0}) }
            let em = new EmbedBuilder().setColor(client.config.color).setDescription(`\`\`\`js\n${ok}\`\`\``);
            return message.channel.send({ embeds : [em] });
        }
    }
}