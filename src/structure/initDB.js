const { query } = require("./database");

async function initDB() {
    console.log("[ TRYING ] Initializing PostgreSQL tables...");

    const statements = [
        `CREATE TABLE IF NOT EXISTS badges (
      user_id TEXT PRIMARY KEY,
      badges TEXT[] DEFAULT '{}'
    )`,

        `CREATE TABLE IF NOT EXISTS blacklist_servers (
      server_id TEXT PRIMARY KEY,
      reason TEXT DEFAULT 'No reason provided',
      date TIMESTAMPTZ DEFAULT NOW()
    )`,

        `CREATE TABLE IF NOT EXISTS blacklist_users (
      user_id TEXT PRIMARY KEY
    )`,

        `CREATE TABLE IF NOT EXISTS dj_roles (
      id SERIAL PRIMARY KEY,
      guild_id TEXT,
      role_id TEXT
    )`,

        `CREATE TABLE IF NOT EXISTS ignore_channels (
      id SERIAL PRIMARY KEY,
      guild_id TEXT NOT NULL,
      channel_id TEXT NOT NULL
    )`,

        `CREATE TABLE IF NOT EXISTS member_join_dm (
      guild_id TEXT PRIMARY KEY,
      enabled BOOLEAN DEFAULT true
    )`,

        `CREATE TABLE IF NOT EXISTS noprefix_rewards (
      user_id TEXT PRIMARY KEY,
      expires_at TIMESTAMPTZ NOT NULL
    )`,

        `CREATE TABLE IF NOT EXISTS noprefix (
      user_id TEXT PRIMARY KEY,
      expire_at BIGINT DEFAULT NULL
    )`,

        `CREATE TABLE IF NOT EXISTS prefixes (
      server_id TEXT PRIMARY KEY,
      prefix TEXT
    )`,

        `CREATE TABLE IF NOT EXISTS premium_guilds (
      guild TEXT PRIMARY KEY,
      expire BIGINT,
      permanent BOOLEAN
    )`,

        `CREATE TABLE IF NOT EXISTS premium_users (
      user_id TEXT PRIMARY KEY,
      expires_at TIMESTAMPTZ NOT NULL,
      max_servers INT DEFAULT 1,
      activated_guilds TEXT[] DEFAULT '{}'
    )`,

        `CREATE TABLE IF NOT EXISTS restrictions (
      guild_id TEXT PRIMARY KEY,
      restricted_text_channels TEXT[] DEFAULT '{}',
      restricted_voice_channels TEXT[] DEFAULT '{}'
    )`,

        `CREATE TABLE IF NOT EXISTS setup_players (
      guild_id TEXT PRIMARY KEY,
      player_mode TEXT NOT NULL
    )`,

        `CREATE TABLE IF NOT EXISTS setups (
      guild_id TEXT PRIMARY KEY,
      channel_id TEXT,
      message_id TEXT,
      prefixz TEXT
    )`,

        `CREATE TABLE IF NOT EXISTS playlists (
      id SERIAL PRIMARY KEY,
      guild_id TEXT NOT NULL,
      name TEXT NOT NULL
    )`,

        `CREATE TABLE IF NOT EXISTS playlist_songs (
      id SERIAL PRIMARY KEY,
      playlist_id INT REFERENCES playlists(id) ON DELETE CASCADE,
      title TEXT,
      url TEXT
    )`,

        `CREATE TABLE IF NOT EXISTS reconnect (
      guild_id TEXT PRIMARY KEY,
      text_id TEXT NOT NULL,
      voice_id TEXT NOT NULL
    )`,

        `CREATE TABLE IF NOT EXISTS shared_playlists (
      share_id TEXT PRIMARY KEY,
      verification_code TEXT NOT NULL,
      playlist_name TEXT,
      created_at TIMESTAMPTZ DEFAULT NOW(),
      expires_at TIMESTAMPTZ NOT NULL
    )`,

        `CREATE TABLE IF NOT EXISTS shared_playlist_songs (
      id SERIAL PRIMARY KEY,
      share_id TEXT REFERENCES shared_playlists(share_id) ON DELETE CASCADE,
      title TEXT,
      url TEXT
    )`,

        `CREATE TABLE IF NOT EXISTS vc_status (
      guild_id TEXT PRIMARY KEY,
      enabled BOOLEAN DEFAULT false
    )`,

        `CREATE TABLE IF NOT EXISTS twenty_four_seven (
      guild_id TEXT PRIMARY KEY,
      text_id TEXT NOT NULL,
      voice_id TEXT NOT NULL
    )`,
    ];

    for (const sql of statements) {
        await query(sql);
    }

    console.log("[ CONNECTED ] PostgreSQL tables initialized.");
}

module.exports = initDB;
