const { query } = require("../structure/database");

/**
 * Playlist model — uses 'playlists' and 'playlist_songs' tables.
 * Returns data in the same nested structure as the old Mongoose model.
 */
module.exports = {
  async findOne({ guildId }) {
    // Get all playlists for this guild
    const playlistRes = await query("SELECT * FROM playlists WHERE guild_id = $1", [guildId]);
    if (playlistRes.rows.length === 0) return null;

    const playlists = [];
    for (const pl of playlistRes.rows) {
      const songRes = await query("SELECT * FROM playlist_songs WHERE playlist_id = $1 ORDER BY id", [pl.id]);
      playlists.push({
        _id: pl.id,
        name: pl.name,
        songs: songRes.rows.map(s => ({ title: s.title, url: s.url, _id: s.id })),
      });
    }

    return {
      guildId,
      playlists,
      save: async function () {
        // Sync playlists back to DB
        // Get current playlist IDs in DB
        const existing = await query("SELECT id, name FROM playlists WHERE guild_id = $1", [guildId]);
        const existingIds = existing.rows.map(r => r.id);
        const currentIds = this.playlists.filter(p => p._id).map(p => p._id);

        // Delete removed playlists
        for (const id of existingIds) {
          if (!currentIds.includes(id)) {
            await query("DELETE FROM playlists WHERE id = $1", [id]);
          }
        }

        for (const pl of this.playlists) {
          if (pl._id) {
            // Update existing playlist — rebuild songs
            await query("DELETE FROM playlist_songs WHERE playlist_id = $1", [pl._id]);
            for (const song of pl.songs) {
              await query("INSERT INTO playlist_songs (playlist_id, title, url) VALUES ($1, $2, $3)", [pl._id, song.title, song.url]);
            }
          } else {
            // Insert new playlist
            const res = await query("INSERT INTO playlists (guild_id, name) VALUES ($1, $2) RETURNING id", [guildId, pl.name]);
            pl._id = res.rows[0].id;
            for (const song of pl.songs) {
              await query("INSERT INTO playlist_songs (playlist_id, title, url) VALUES ($1, $2, $3)", [pl._id, song.title, song.url]);
            }
          }
        }
      },
    };
  },

  // Constructor-like for: new Playlist({ guildId, playlists: [] })
  create(data) {
    return {
      guildId: data.guildId,
      playlists: data.playlists || [],
      save: async function () {
        for (const pl of this.playlists) {
          const res = await query("INSERT INTO playlists (guild_id, name) VALUES ($1, $2) RETURNING id", [this.guildId, pl.name]);
          pl._id = res.rows[0].id;
          for (const song of (pl.songs || [])) {
            await query("INSERT INTO playlist_songs (playlist_id, title, url) VALUES ($1, $2, $3)", [pl._id, song.title, song.url]);
          }
        }
        return this;
      },
    };
  },

  async deleteOne({ guildId }) {
    // Delete all playlists and their songs for this guild
    const playlists = await query("SELECT id FROM playlists WHERE guild_id = $1", [guildId]);
    for (const pl of playlists.rows) {
      await query("DELETE FROM playlist_songs WHERE playlist_id = $1", [pl.id]);
    }
    await query("DELETE FROM playlists WHERE guild_id = $1", [guildId]);
  },
};
