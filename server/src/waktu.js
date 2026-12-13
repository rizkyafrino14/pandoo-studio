// Tanggal hari ini menurut WIB, format YYYY-MM-DD.
export const hariIni = () => new Date(Date.now() + 7 * 3600e3).toISOString().slice(0, 10);
