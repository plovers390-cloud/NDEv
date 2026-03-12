const { query } = require("../structure/database");

module.exports = {
  async findOne({ guildId }) {
    const res = await query("SELECT * FROM restrictions WHERE guild_id = $1", [guildId]);
    if (!res.rows[0]) return null;
    return {
      guildId: res.rows[0].guild_id,
      restrictedTextChannels: res.rows[0].restricted_text_channels || [],
      restrictedVoiceChannels: res.rows[0].restricted_voice_channels || [],
      save: async function () {
        await query(
          "UPDATE restrictions SET restricted_text_channels = $1, restricted_voice_channels = $2 WHERE guild_id = $3",
          [this.restrictedTextChannels, this.restrictedVoiceChannels, this.guildId]
        );
      },
    };
  },

  async create({ guildId, restrictedTextChannels = [], restrictedVoiceChannels = [] }) {
    await query(
      "INSERT INTO restrictions (guild_id, restricted_text_channels, restricted_voice_channels) VALUES ($1, $2, $3) ON CONFLICT (guild_id) DO UPDATE SET restricted_text_channels = $2, restricted_voice_channels = $3",
      [guildId, restrictedTextChannels, restrictedVoiceChannels]
    );
    return { guildId, restrictedTextChannels, restrictedVoiceChannels };
  },

  async findOneAndUpdate({ guildId }, update, options = {}) {
    const existing = await this.findOne({ guildId });
    if (!existing && options.upsert) {
      return await this.create({ guildId, ...(update.$set || update) });
    }
    if (!existing) return null;

    if (update.$push) {
      for (const [key, val] of Object.entries(update.$push)) {
        if (existing[key] && !existing[key].includes(val)) {
          existing[key].push(val);
        }
      }
    }
    if (update.$pull) {
      for (const [key, val] of Object.entries(update.$pull)) {
        if (existing[key]) {
          existing[key] = existing[key].filter(v => v !== val);
        }
      }
    }
    if (update.$set) {
      Object.assign(existing, update.$set);
    }
    await existing.save();
    return existing;
  },

  async deleteOne({ guildId }) {
    await query("DELETE FROM restrictions WHERE guild_id = $1", [guildId]);
  },
};
