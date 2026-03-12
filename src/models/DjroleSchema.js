const { query } = require("../structure/database");

module.exports = {
  async findOne({ guildId }) {
    const res = await query("SELECT * FROM dj_roles WHERE guild_id = $1", [guildId]);
    return res.rows[0] ? { guildId: res.rows[0].guild_id, roleId: res.rows[0].role_id } : null;
  },

  async create({ guildId, roleId }) {
    await query("INSERT INTO dj_roles (guild_id, role_id) VALUES ($1, $2)", [guildId, roleId]);
    return { guildId, roleId };
  },

  async deleteOne({ guildId }) {
    await query("DELETE FROM dj_roles WHERE guild_id = $1 LIMIT 1", [guildId]);
  },

  async deleteMany({ guildId }) {
    await query("DELETE FROM dj_roles WHERE guild_id = $1", [guildId]);
  },

  async find({ guildId }) {
    const res = await query("SELECT * FROM dj_roles WHERE guild_id = $1", [guildId]);
    return res.rows.map(r => ({ guildId: r.guild_id, roleId: r.role_id }));
  },
};
