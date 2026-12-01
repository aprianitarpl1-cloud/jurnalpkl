import "server-only";
import { redirect } from "next/navigation";
import { bacaSesi } from "./session";

export async function wajibMurid() {
  const sesi = await bacaSesi();
  if (!sesi || sesi.peran !== "murid") redirect("/masuk");
  return sesi;
}

export async function wajibAdmin() {
  const sesi = await bacaSesi();
  if (!sesi || sesi.peran !== "admin") redirect("/login");
  return sesi;
}