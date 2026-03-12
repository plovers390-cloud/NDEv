const { query } = require("../structure/database");

module.exports = {
    async findOne({ serverId }) {
        const res = await query("SELECT * FROM prefixes WHERE server_id = $1", [serverId]);
        return res.rows[0] ? { serverId: res.rows[0].server_id, prefix: res.rows[0].prefix } : null;
    },

    async create({ serverId, prefix }) {
        await query("INSERT INTO prefixes (server_id, prefix) VALUES ($1, $2) ON CONFLICT (server_id) DO UPDATE SET prefix = $2", [serverId, prefix]);
        return { serverId, prefix };
    },

    async findOneAndUpdate({ serverId }, update) {
        const prefix = update.prefix || (update.$set && update.$set.prefix);
        if (prefix) {
            const res = await query("INSERT INTO prefixes (server_id, prefix) VALUES ($1, $2) ON CONFLICT (server_id) DO UPDATE SET prefix = $2 RETURNING *", [serverId, prefix]);
            return res.rows[0] ? { serverId: res.rows[0].server_id, prefix: res.rows[0].prefix } : null;
        }
        return null;
    },

    async deleteOne({ serverId }) {
        await query("DELETE FROM prefixes WHERE server_id = $1", [serverId]);
    },
};