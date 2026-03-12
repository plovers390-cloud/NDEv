const { query } = require("../structure/database");

module.exports = {
  async findOne({ guildId }) {
    const res = await query("SELECT * FROM twenty_four_seven WHERE guild_id = $1", [guildId]);
    return res.rows[0]
      ? { guildId: res.rows[0].guild_id, textId: res.rows[0].text_id, voiceId: res.rows[0].voice_id }
      : null;
  },

  async create({ guildId, textId, voiceId }) {
    await query(
      "INSERT INTO twenty_four_seven (guild_id, text_id, voice_id) VALUES ($1, $2, $3) ON CONFLICT (guild_id) DO UPDATE SET text_id = $2, voice_id = $3",
      [guildId, textId, voiceId]
    );
    return { guildId, textId, voiceId };
  },

  async deleteOne({ guildId }) {
    await query("DELETE FROM twenty_four_seven WHERE guild_id = $1", [guildId]);
  },
};
