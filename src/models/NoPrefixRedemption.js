const { query } = require("../structure/database");

module.exports = {
  async findOne({ userId }) {
    const res = await query("SELECT * FROM noprefix_rewards WHERE user_id = $1", [userId]);
    return res.rows[0] ? { userId: res.rows[0].user_id, expiresAt: res.rows[0].expires_at } : null;
  },

  async create({ userId, expiresAt }) {
    await query("INSERT INTO noprefix_rewards (user_id, expires_at) VALUES ($1, $2) ON CONFLICT (user_id) DO UPDATE SET expires_at = $2", [userId, expiresAt]);
    return { userId, expiresAt };
  },

  async deleteOne({ userId }) {
    await query("DELETE FROM noprefix_rewards WHERE user_id = $1", [userId]);
  },
};