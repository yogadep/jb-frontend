// Terbaru dulu. Backend yang baru sudah mengurutkannya, versi lamanya belum,
// jadi diurutkan di sini supaya hasilnya sama dengan backend mana pun.
export const newestFirst = (items) => [...items].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
