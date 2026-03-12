const { query } = require("../structure/database");

module.exports = {
  async findOne({ serverId }) {
    const res = await query("SELECT * FROM blacklist_servers WHERE server_id = $1", [serverId]);
    return res.rows[0] ? { serverId: res.rows[0].server_id, reason: res.rows[0].reason, date: res.rows[0].date } : null;
  },

  async create({ serverId, reason = "No reason provided" }) {
    await query("INSERT INTO blacklist_servers (server_id, reason) VALUES ($1, $2) ON CONFLICT (server_id) DO NOTHING", [serverId, reason]);
    return { serverId, reason };
  },

  async deleteOne({ serverId }) {
    await query("DELETE FROM blacklist_servers WHERE server_id = $1", [serverId]);
  },

  async find() {
    const res = await query("SELECT * FROM blacklist_servers");
    return res.rows.map(r => ({ serverId: r.server_id, reason: r.reason, date: r.date }));
  },
};
