const { query } = require("../structure/database");

module.exports = {
    async findOne({ UserID }) {
        const res = await query("SELECT * FROM premium_users WHERE user_id = $1", [UserID]);
        if (!res.rows[0]) return null;
        return {
            UserID: res.rows[0].user_id,
            ExpiresAt: res.rows[0].expires_at,
            MaxServers: res.rows[0].max_servers,
            ActivatedGuilds: res.rows[0].activated_guilds || [],
            save: async function () {
                await query(
                    "UPDATE premium_users SET expires_at = $1, max_servers = $2, activated_guilds = $3 WHERE user_id = $4",
                    [this.ExpiresAt, this.MaxServers, this.ActivatedGuilds, this.UserID]
                );
            },
        };
    },

    async create({ UserID, ExpiresAt, MaxServers = 1, ActivatedGuilds = [] }) {
        await query(
            "INSERT INTO premium_users (user_id, expires_at, max_servers, activated_guilds) VALUES ($1, $2, $3, $4) ON CONFLICT (user_id) DO UPDATE SET expires_at = $2, max_servers = $3, activated_guilds = $4",
            [UserID, ExpiresAt, MaxServers, ActivatedGuilds]
        );
        return { UserID, ExpiresAt, MaxServers, ActivatedGuilds };
    },

    async deleteOne({ UserID }) {
        await query("DELETE FROM premium_users WHERE user_id = $1", [UserID]);
    },

    async find() {
        const res = await query("SELECT * FROM premium_users");
        return res.rows.map(r => ({
            UserID: r.user_id,
            ExpiresAt: r.expires_at,
            MaxServers: r.max_servers,
            ActivatedGuilds: r.activated_guilds || [],
        }));
    },
};