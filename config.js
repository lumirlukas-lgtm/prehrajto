module.exports = {
    PREHRAJ_EMAIL:    process.env.PREHRAJ_EMAIL    || "tvojemail",
    PREHRAJ_PASSWORD: process.env.PREHRAJ_PASSWORD || "tvojpass",
    TMDB_API_KEY:     process.env.TMDB_API_KEY     || "apikey",
    PORT:             process.env.PORT              || 7000,
};