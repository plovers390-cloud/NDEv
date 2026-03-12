const { query } = require("../structure/database");

// Constructor-style function to match: new schema({ Guild, Expire, Permanent }).save()
function PremiumGuildModel(data) {
    this.Guild = data.Guild;
    this.Expire = data.Expire;
    this.Permanent = data.Permanent;
    this.save = async () => {
        await query(
            "INSERT INTO premium_guilds (guild, expire, permanent) VALUES ($1, $2, $3) ON CONFLICT (guild) DO UPDATE SET expire = $2, permanent = $3",
            [this.Guild, this.Expire, this.Permanent]
        );
        return this;
    };
}

PremiumGuildModel.findOne = async function ({ Guild }) {
    const res = await query("SELECT * FROM premium_guilds WHERE guild = $1", [Guild]);
    return res.rows[0] ? { Guild: res.rows[0].guild, Expire: res.rows[0].expire, Permanent: res.rows[0].permanent } : null;
};

PremiumGuildModel.find = async function (where = {}) {
    if (where.Permanent === false) {
        const res = await query("SELECT * FROM premium_guilds WHERE permanent = false AND expire < $1", [where.Expire?.$lt || Date.now()]);
        return res.rows.map(r => ({ Guild: r.guild, Expire: r.expire, Permanent: r.permanent }));
    }
    const res = await query("SELECT * FROM premium_guilds");
    return res.rows.map(r => ({ Guild: r.guild, Expire: r.expire, Permanent: r.permanent }));
};

PremiumGuildModel.deleteOne = async function ({ Guild }) {
    await query("DELETE FROM premium_guilds WHERE guild = $1", [Guild]);
};

module.exports = PremiumGuildModel;
