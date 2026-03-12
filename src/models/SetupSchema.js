const { query } = require("../structure/database");

module.exports = {
  async findOne({ guildId }) {
    const res = await query("SELECT * FROM setups WHERE guild_id = $1", [guildId]);
    if (!res.rows[0]) return null;
    return {
      guildId: res.rows[0].guild_id,
      channelId: res.rows[0].channel_id,
      messageId: res.rows[0].message_id,
      prefixz: res.rows[0].prefixz,
      save: async function () {
        await query(
          "UPDATE setups SET channel_id = $1, message_id = $2, prefixz = $3 WHERE guild_id = $4",
          [this.channelId, this.messageId, this.prefixz, this.guildId]
        );
      },
    };
  },

  async create({ guildId, channelId = null, messageId = null, prefixz = null }) {
    await query(
      "INSERT INTO setups (guild_id, channel_id, message_id, prefixz) VALUES ($1, $2, $3, $4) ON CONFLICT (guild_id) DO UPDATE SET channel_id = $2, message_id = $3, prefixz = $4",
      [guildId, channelId, messageId, prefixz]
    );
    return { guildId, channelId, messageId, prefixz };
  },

  async findOneAndUpdate({ guildId }, update, options = {}) {
    const data = update.$set || update;
    const res = await query(
      "INSERT INTO setups (guild_id, channel_id, message_id, prefixz) VALUES ($1, $2, $3, $4) ON CONFLICT (guild_id) DO UPDATE SET channel_id = COALESCE($2, setups.channel_id), message_id = COALESCE($3, setups.message_id), prefixz = COALESCE($4, setups.prefixz) RETURNING *",
      [guildId, data.channelId || null, data.messageId || null, data.prefixz || null]
    );
    return res.rows[0] ? { guildId: res.rows[0].guild_id, channelId: res.rows[0].channel_id, messageId: res.rows[0].message_id, prefixz: res.rows[0].prefixz } : null;
  },

  async deleteOne({ guildId }) {
    await query("DELETE FROM setups WHERE guild_id = $1", [guildId]);
  },
};
