const { query } = require("../structure/database");

module.exports = {
  async findOne({ guildId, channelId }) {
    const res = await query("SELECT * FROM ignore_channels WHERE guild_id = $1 AND channel_id = $2", [guildId, channelId]);
    return res.rows[0] ? { guildId: res.rows[0].guild_id, channelId: res.rows[0].channel_id } : null;
  },

  async create({ guildId, channelId }) {
    await query("INSERT INTO ignore_channels (guild_id, channel_id) VALUES ($1, $2)", [guildId, channelId]);
    return { guildId, channelId };
  },

  async deleteOne({ guildId, channelId }) {
    await query("DELETE FROM ignore_channels WHERE guild_id = $1 AND channel_id = $2", [guildId, channelId]);
  },

  async find({ guildId }) {
    const res = await query("SELECT * FROM ignore_channels WHERE guild_id = $1", [guildId]);
    return res.rows.map(r => ({ guildId: r.guild_id, channelId: r.channel_id }));
  },
};
