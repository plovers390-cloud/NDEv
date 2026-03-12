const { query } = require("../structure/database");

module.exports = {
  async findOne({ userId }) {
    const res = await query("SELECT * FROM blacklist_users WHERE user_id = $1", [userId]);
    return res.rows[0] ? { userId: res.rows[0].user_id } : null;
  },

  async create({ userId }) {
    await query("INSERT INTO blacklist_users (user_id) VALUES ($1) ON CONFLICT (user_id) DO NOTHING", [userId]);
    return { userId };
  },

  async deleteOne({ userId }) {
    await query("DELETE FROM blacklist_users WHERE user_id = $1", [userId]);
  },

  async find() {
    const res = await query("SELECT * FROM blacklist_users");
    return res.rows.map(r => ({ userId: r.user_id }));
  },
};
