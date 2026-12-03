export const tTagihan = (l: { tambahan: { tagihanOrtu: number }[] }) =>
  l.tambahan.reduce((s, t) => s + t.tagihanOrtu, 0);

export const tFee = (l: { tambahan: { feeTutor: number }[] }) =>
  l.tambahan.reduce((s, t) => s + t.feeTutor, 0);