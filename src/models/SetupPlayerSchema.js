const { query } = require("../structure/database");

module.exports = {
  async findOne({ guildId }) {
    const res = await query("SELECT * FROM setup_players WHERE guild_id = $1", [guildId]);
    return res.rows[0] ? { guildId: res.rows[0].guild_id, playerMode: res.rows[0].player_mode } : null;
  },

  async create({ guildId, playerMode }) {
    await query(
      "INSERT INTO setup_players (guild_id, player_mode) VALUES ($1, $2) ON CONFLICT (guild_id) DO UPDATE SET player_mode = $2",
      [guildId, playerMode]
    );
    return { guildId, playerMode };
  },

  async findOneAndUpdate({ guildId }, update, options = {}) {
    const playerMode = update.playerMode || (update.$set && update.$set.playerMode);
    if (playerMode) {
      const res = await query(
        "INSERT INTO setup_players (guild_id, player_mode) VALUES ($1, $2) ON CONFLICT (guild_id) DO UPDATE SET player_mode = $2 RETURNING *",
        [guildId, playerMode]
      );
      return res.rows[0] ? { guildId: res.rows[0].guild_id, playerMode: res.rows[0].player_mode } : null;
    }
    return null;
  },

  async deleteOne({ guildId }) {
    await query("DELETE FROM setup_players WHERE guild_id = $1", [guildId]);
  },
};
