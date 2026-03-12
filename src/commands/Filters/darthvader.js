const { ContainerBuilder, TextDisplayBuilder, MessageFlags } = require("discord.js");

module.exports = {
  name: "darthvader",
  description: "Manage darthvader audio filter.",
  category: "Filters",
  inVc: true,
  sameVc: true,

  run: async (client, message, args, prefix, player) => {
    if (!player) {
      const c = new ContainerBuilder().addTextDisplayComponents(
        new TextDisplayBuilder().setContent("## <:Ncut:1479865491768999936> No Player\nNo active player in this server.")
      );
      return message.reply({ components: [c], flags: MessageFlags.IsComponentsV2 });
    }

    const mode = player.filters["darthvader"];
    if (mode) {
        player.filters.clearFilters();
        const c = new ContainerBuilder().addTextDisplayComponents(
            new TextDisplayBuilder().setContent("## <:Ntick1:1479865543438630963> Filter Removed\nThe **darthvader** filter has been disabled.")
        );
        return message.reply({ components: [c], flags: MessageFlags.IsComponentsV2 });
    } else {
        player.filters.clearFilters();
        if ("darthvader" === "reset") {
             const c = new ContainerBuilder().addTextDisplayComponents(
                new TextDisplayBuilder().setContent("## <:Ntick1:1479865543438630963> Filters Reset\nAll audio filters have been cleared.")
            );
            return message.reply({ components: [c], flags: MessageFlags.IsComponentsV2 });
        }
        
        // Apply filter logic (attempting dynamic resolution)
        const methodName = "set" + "darthvader".charAt(0).toUpperCase() + "darthvader".slice(1);
        if (typeof player.filters[methodName] === 'function') {
            player.filters[methodName](true);
        } else {
            // Fallback for direct properties
            player.filters["darthvader"] = true;
        }

        const c = new ContainerBuilder().addTextDisplayComponents(
            new TextDisplayBuilder().setContent("## <:Ntick1:1479865543438630963> Filter Applied\nThe **darthvader** filter is now active.")
        );
        return message.reply({ components: [c], flags: MessageFlags.IsComponentsV2 });
    }
  }
};