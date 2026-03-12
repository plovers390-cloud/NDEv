const { query } = require("../structure/database");

module.exports = {
  async findOne({ guildID }) {
    const res = await query("SELECT * FROM vc_status WHERE guild_id = $1", [guildID]);
    return res.rows[0] ? { guildID: res.rows[0].guild_id, enabled: res.rows[0].enabled } : null;
  },

  async create({ guildID, enabled = false }) {
    await query(
      "INSERT INTO vc_status (guild_id, enabled) VALUES ($1, $2) ON CONFLICT (guild_id) DO UPDATE SET enabled = $2",
      [guildID, enabled]
    );
    return { guildID, enabled };
  },

  async findOneAndUpdate({ guildID }, update, options = {}) {
    const enabled = update.enabled !== undefined ? update.enabled : (update.$set && update.$set.enabled);
    if (enabled !== undefined) {
      const res = await query(
        "INSERT INTO vc_status (guild_id, enabled) VALUES ($1, $2) ON CONFLICT (guild_id) DO UPDATE SET enabled = $2 RETURNING *",
        [guildID, enabled]
      );
      return res.rows[0] ? { guildID: res.rows[0].guild_id, enabled: res.rows[0].enabled } : null;
    }
    return null;
  },

  async deleteOne({ guildID }) {
    await query("DELETE FROM vc_status WHERE guild_id = $1", [guildID]);
  },
};