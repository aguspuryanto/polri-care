"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { ONBOARDED_COOKIE } from "@/lib/utils";

export async function start() {
  (await cookies()).set(ONBOARDED_COOKIE, "1", { maxAge: 60 * 60 * 24 * 365, httpOnly: true, sameSite: "lax" });
  redirect("/");
}

/** Belum ada autentikasi: keluar hanya mengembalikan pengguna ke layar pembuka. */
export async function leave() {
  (await cookies()).delete(ONBOARDED_COOKIE);
  redirect("/mulai");
}
