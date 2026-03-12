const { query } = require("../structure/database");

module.exports = {
    async findOne({ userId }) {
        const res = await query("SELECT * FROM badges WHERE user_id = $1", [userId]);
        return res.rows[0] ? { userId: res.rows[0].user_id, badges: res.rows[0].badges || [], save: async function () { await query("UPDATE badges SET badges = $1 WHERE user_id = $2", [this.badges, this.userId]); } } : null;
    },

    async create({ userId, badges = [] }) {
        await query("INSERT INTO badges (user_id, badges) VALUES ($1, $2) ON CONFLICT (user_id) DO UPDATE SET badges = $2", [userId, badges]);
        return { userId, badges };
    },

    async updateOne({ userId }, { $push, $pull }) {
        if ($push && $push.badges) {
            await query("UPDATE badges SET badges = array_append(badges, $1) WHERE user_id = $2", [$push.badges, userId]);
        }
        if ($pull && $pull.badges) {
            await query("UPDATE badges SET badges = array_remove(badges, $1) WHERE user_id = $2", [$pull.badges, userId]);
        }
    },
};
