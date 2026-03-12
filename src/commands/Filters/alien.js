const { ContainerBuilder, TextDisplayBuilder, MessageFlags } = require("discord.js");

module.exports = {
  name: "alien",
  description: "Manage alien audio filter.",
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

    const mode = player.filters["alien"];
    if (mode) {
        player.filters.clearFilters();
        const c = new ContainerBuilder().addTextDisplayComponents(
            new TextDisplayBuilder().setContent("## <:Ntick1:1479865543438630963> Filter Removed\nThe **alien** filter has been disabled.")
        );
        return message.reply({ components: [c], flags: MessageFlags.IsComponentsV2 });
    } else {
        player.filters.clearFilters();
        if ("alien" === "reset") {
             const c = new ContainerBuilder().addTextDisplayComponents(
                new TextDisplayBuilder().setContent("## <:Ntick1:1479865543438630963> Filters Reset\nAll audio filters have been cleared.")
            );
            return message.reply({ components: [c], flags: MessageFlags.IsComponentsV2 });
        }
        
        // Apply filter logic (attempting dynamic resolution)
        const methodName = "set" + "alien".charAt(0).toUpperCase() + "alien".slice(1);
        if (typeof player.filters[methodName] === 'function') {
            player.filters[methodName](true);
        } else {
            // Fallback for direct properties
            player.filters["alien"] = true;
        }

        const c = new ContainerBuilder().addTextDisplayComponents(
            new TextDisplayBuilder().setContent("## <:Ntick1:1479865543438630963> Filter Applied\nThe **alien** filter is now active.")
        );
        return message.reply({ components: [c], flags: MessageFlags.IsComponentsV2 });
    }
  }
};