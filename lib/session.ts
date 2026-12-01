import "server-only";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

export type Sesi =
  | { peran: "murid"; siswaId: number }
  | { peran: "admin" };

const NAMA_COOKIE = "sesi";
const DURASI_DETIK = 60 * 60 * 8; // 8 jam

function kunci() {
  const rahasia = process.env.SESSION_SECRET;
  if (!rahasia || rahasia.length < 32) {
    throw new Error("SESSION_SECRET belum diatur atau kurang dari 32 karakter.");
  }
  return new TextEncoder().encode(rahasia);
}

export async function buatSesi(sesi: Sesi) {
  const token = await new SignJWT({ ...sesi })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(`${DURASI_DETIK}s`)
    .sign(kunci());

  const toko = await cookies();
  toko.set(NAMA_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: DURASI_DETIK,
  });
}

export async function bacaSesi(): Promise<Sesi | null> {
  const toko = await cookies();
  const token = toko.get(NAMA_COOKIE)?.value;
  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, kunci(), {
      algorithms: ["HS256"],
    });
    if (payload.peran === "admin") return { peran: "admin" };
    if (payload.peran === "murid" && typeof payload.siswaId === "number") {
      return { peran: "murid", siswaId: payload.siswaId };
    }
    return null;
  } catch {
    return null; // token rusak, dipalsukan, atau kedaluwarsa
  }
}

export async function hapusSesi() {
  const toko = await cookies();
  toko.delete(NAMA_COOKIE);
}