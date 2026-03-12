const { query } = require("../structure/database");

module.exports = {
  async findOne({ guildId }) {
    const res = await query("SELECT * FROM member_join_dm WHERE guild_id = $1", [guildId]);
    return res.rows[0] ? { guildId: res.rows[0].guild_id, enabled: res.rows[0].enabled } : null;
  },

  async create({ guildId, enabled = true }) {
    await query("INSERT INTO member_join_dm (guild_id, enabled) VALUES ($1, $2) ON CONFLICT (guild_id) DO UPDATE SET enabled = $2", [guildId, enabled]);
    return { guildId, enabled };
  },

  async deleteOne({ guildId }) {
    await query("DELETE FROM member_join_dm WHERE guild_id = $1", [guildId]);
  },

  async findOneAndUpdate({ guildId }, update) {
    const enabled = update.enabled !== undefined ? update.enabled : (update.$set && update.$set.enabled);
    if (enabled !== undefined) {
      const res = await query("UPDATE member_join_dm SET enabled = $1 WHERE guild_id = $2 RETURNING *", [enabled, guildId]);
      return res.rows[0] ? { guildId: res.rows[0].guild_id, enabled: res.rows[0].enabled } : null;
    }
    return null;
  },
};
