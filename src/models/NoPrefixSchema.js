const { query } = require("../structure/database");

module.exports = {
  async findOne({ userId }) {
    const res = await query("SELECT * FROM noprefix WHERE user_id = $1", [userId]);
    return res.rows[0] ? { userId: res.rows[0].user_id, expireAt: res.rows[0].expire_at } : null;
  },

  async find(where = {}) {
    if (where.userId) {
      const res = await query("SELECT * FROM noprefix WHERE user_id = $1", [where.userId]);
      return res.rows.map(r => ({ userId: r.user_id, expireAt: r.expire_at }));
    }
    const res = await query("SELECT * FROM noprefix");
    return res.rows.map(r => ({ userId: r.user_id, expireAt: r.expire_at }));
  },

  async create({ userId, expireAt = null }) {
    await query("INSERT INTO noprefix (user_id, expire_at) VALUES ($1, $2) ON CONFLICT (user_id) DO UPDATE SET expire_at = $2", [userId, expireAt]);
    return { userId, expireAt };
  },

  async deleteOne({ userId }) {
    await query("DELETE FROM noprefix WHERE user_id = $1", [userId]);
  },

  async findOneAndDelete({ userId }) {
    const res = await query("DELETE FROM noprefix WHERE user_id = $1 RETURNING *", [userId]);
    return res.rows[0] ? { userId: res.rows[0].user_id, expireAt: res.rows[0].expire_at } : null;
  },
};