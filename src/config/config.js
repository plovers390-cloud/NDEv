require("dotenv").config();

module.exports = {
  token: process.env.TOKEN || "",
  prefix: ".",
  color: "#ff0000",
  databaseUrl: process.env.DATABASE_URL || "",
  ownerIDS: (process.env.OWNER_IDS || "").split(",").filter(Boolean),
  vote: false,
  image: process.env.BOT_BANNER || "",
  setupBgLink: process.env.BOT_BANNER || "",
  invite: process.env.INVITE_LINK || "https://discord.com/oauth2/authorize?client_id=1477676397311824094&permissions=8&integration_type=0&scope=bot+applications.commands",
  inviteTwo: process.env.INVITE_LINK || "https://discord.com/oauth2/authorize?client_id=1477676397311824094&permissions=8&integration_type=0&scope=bot+applications.commands",
  inviteThree: process.env.INVITE_LINK || "https://discord.com/oauth2/authorize?client_id=1477676397311824094&permissions=8&integration_type=0&scope=bot+applications.commands`",
  ssLink: process.env.SUPPORT_SERVER || "https://discord.gg/HcgePb89Bs",
  topGg: process.env.TOPGG_LINK || "",
  topgg_Api: process.env.TOPGG_API || "",
  noprefixLog: process.env.WEBHOOK_NOPREFIX || "",
  cmd_log: process.env.WEBHOOK_CMD || "",
  error_log: process.env.WEBHOOK_ERROR || "",
  blacklist_log: process.env.WEBHOOK_BLACKLIST || "",
  join_log: process.env.WEBHOOK_JOIN || "",
  leave_log: process.env.WEBHOOK_LEAVE || "",
  spotiId: process.env.SPOTIFY_CLIENT_ID || "",
  spotiSecret: process.env.SPOTIFY_CLIENT_SECRET || "",

  // Bot branding
  botName: "N.dev",
  developer: "Nothing",

  nodes: [
    {
      name: process.env.NODE1_NAME || "Node 1",
      host: process.env.NODE1_HOST || "zac.hidencloud.com ",
      port: parseInt(process.env.NODE1_PORT) || 24577,
      password: process.env.NODE1_PASS || "youshallnotpass",
      secure: false
    }
  ],
};
