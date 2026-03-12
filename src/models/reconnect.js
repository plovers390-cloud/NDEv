const { query } = require("../structure/database");

module.exports = {
  async findOne({ guildId }) {
    const res = await query("SELECT * FROM reconnect WHERE guild_id = $1", [guildId]);
    return res.rows[0]
      ? { GuildId: res.rows[0].guild_id, TextId: res.rows[0].text_id, VoiceId: res.rows[0].voice_id }
      : null;
  },

  async find() {
    const res = await query("SELECT * FROM reconnect");
    return res.rows.map(r => ({ GuildId: r.guild_id, TextId: r.text_id, VoiceId: r.voice_id }));
  },

  async create({ GuildId, TextId, VoiceId }) {
    await query(
      "INSERT INTO reconnect (guild_id, text_id, voice_id) VALUES ($1, $2, $3) ON CONFLICT (guild_id) DO UPDATE SET text_id = $2, voice_id = $3",
      [GuildId, TextId, VoiceId]
    );
    return { GuildId, TextId, VoiceId };
  },

  async findOneAndUpdate({ GuildId }, update, options = {}) {
    const data = update.$set || update;
    const res = await query(
      "INSERT INTO reconnect (guild_id, text_id, voice_id) VALUES ($1, $2, $3) ON CONFLICT (guild_id) DO UPDATE SET text_id = COALESCE($2, reconnect.text_id), voice_id = COALESCE($3, reconnect.voice_id) RETURNING *",
      [GuildId, data.TextId, data.VoiceId]
    );
    return res.rows[0] ? { GuildId: res.rows[0].guild_id, TextId: res.rows[0].text_id, VoiceId: res.rows[0].voice_id } : null;
  },

  async deleteOne({ GuildId }) {
    await query("DELETE FROM reconnect WHERE guild_id = $1", [GuildId]);
  },
};
