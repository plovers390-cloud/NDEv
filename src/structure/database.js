const { Pool } = require("pg");

let pool = null;

function getPool() {
    if (!pool) {
        const config = require("../config/config");
        pool = new Pool({
            connectionString: config.databaseUrl,
            ssl: config.databaseUrl?.includes("localhost")
                ? false
                : { rejectUnauthorized: false },
            max: 10,
            idleTimeoutMillis: 30000,
            connectionTimeoutMillis: 10000,
        });

        pool.on("error", (err) => {
            console.error("[DATABASE] Unexpected pool error:", err);
        });
    }
    return pool;
}

async function query(text, params) {
    const client = await getPool().connect();
    try {
        const result = await client.query(text, params);
        return result;
    } finally {
        client.release();
    }
}

module.exports = { getPool, query };
