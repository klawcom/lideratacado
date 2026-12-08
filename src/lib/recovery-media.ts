import type { MidiaRow } from "./catalog.functions";

export const RECOVERY_MEDIA_BASE_URL = "https://pub-9ce409dfb53a44ecbc1d43f59435de53.r2.dev";

export const RECOVERY_MEDIA_COUNTS: Record<string, { fotos: number; videos: number }> = {
  "PIMA-01": { fotos: 33, videos: 5 },
  "PIMA-02": { fotos: 194, videos: 11 },
  "PIMA-03": { fotos: 42, videos: 5 },
  "PIMA-04": { fotos: 185, videos: 18 },
  "PIMA-05": { fotos: 35, videos: 6 },
  "PIMA-06": { fotos: 107, videos: 13 },
  "PIMA-07": { fotos: 148, videos: 9 },
  "PIMA-08": { fotos: 42, videos: 6 },
  "PIMA-09": { fotos: 141, videos: 13 },
  "PIMA-10": { fotos: 93, videos: 3 },
  "PIMA-11": { fotos: 130, videos: 23 },
  "PIMA-12": { fotos: 105, videos: 12 },
  "PIMA-13": { fotos: 50, videos: 2 },
  "PIMA-14": { fotos: 91, videos: 22 },
  "PIMA-15": { fotos: 27, videos: 2 },
  "PIMA-16": { fotos: 46, videos: 5 },
  "PIMA-17": { fotos: 80, videos: 13 },
  "PIMA-18": { fotos: 73, videos: 6 },
  "PIMA-19": { fotos: 99, videos: 8 },
  "PIMA-20": { fotos: 32, videos: 4 },
  "PIMA-21": { fotos: 37, videos: 3 },
};

export function buildRecoveryMidias(codigo: string): MidiaRow[] {
  const counts = RECOVERY_MEDIA_COUNTS[codigo];
  if (!counts) return [];

  const fotos: MidiaRow[] = Array.from({ length: counts.fotos }, (_, i) => {
    const num = String(i + 1).padStart(2, "0");
    return {
      id: `${codigo}-foto-${num}`,
      tipo: "foto",
      url: `${RECOVERY_MEDIA_BASE_URL}/products/${codigo}/${num}.webp`,
      video_externo: null,
      capa_url: null,
      ordem: i,
      principal: i === 0,
    };
  });

  const videos: MidiaRow[] = Array.from({ length: counts.videos }, (_, i) => {
    const num = String(i + 1).padStart(2, "0");
    return {
      id: `${codigo}-video-${num}`,
      tipo: "video",
      url: `${RECOVERY_MEDIA_BASE_URL}/products/${codigo}/video-${num}.mp4`,
      video_externo: null,
      capa_url: `${RECOVERY_MEDIA_BASE_URL}/products/${codigo}/video-${num}-capa.webp`,
      ordem: counts.fotos + i,
      principal: false,
    };
  });

  return [...fotos, ...videos];
}
