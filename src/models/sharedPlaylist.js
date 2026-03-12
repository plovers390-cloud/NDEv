const { query } = require("../structure/database");

module.exports = {
  async findOne({ shareId }) {
    const res = await query("SELECT * FROM shared_playlists WHERE share_id = $1", [shareId]);
    if (!res.rows[0]) return null;

    const songRes = await query("SELECT * FROM shared_playlist_songs WHERE share_id = $1 ORDER BY id", [shareId]);

    return {
      shareId: res.rows[0].share_id,
      verificationCode: res.rows[0].verification_code,
      playlist: {
        name: res.rows[0].playlist_name,
        songs: songRes.rows.map(s => ({ title: s.title, url: s.url })),
      },
      createdAt: res.rows[0].created_at,
      expiresAt: res.rows[0].expires_at,
    };
  },

  async create({ shareId, verificationCode, playlist, expiresAt }) {
    await query(
      "INSERT INTO shared_playlists (share_id, verification_code, playlist_name, expires_at) VALUES ($1, $2, $3, $4)",
      [shareId, verificationCode, playlist.name, expiresAt]
    );
    for (const song of (playlist.songs || [])) {
      await query(
        "INSERT INTO shared_playlist_songs (share_id, title, url) VALUES ($1, $2, $3)",
        [shareId, song.title, song.url]
      );
    }
    return { shareId, verificationCode, playlist, expiresAt };
  },

  async deleteOne({ shareId }) {
    await query("DELETE FROM shared_playlist_songs WHERE share_id = $1", [shareId]);
    await query("DELETE FROM shared_playlists WHERE share_id = $1", [shareId]);
  },
};
