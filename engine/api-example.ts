/**
 * Ini adalah contoh bagaimana kamu membuat API di Next.js (App Router)
 * File ini nantinya diletakkan di: app/api/registry/[name]/route.ts
 */

/*
import { NextResponse } from "next/server";
import registry from "@/engine/registry/components.json";

export async function GET(
  request: Request,
  { params }: { params: { name: string } }
) {
  const name = params.name;
  const component = registry[name];

  if (!component) {
    return NextResponse.json({ error: "Component not found" }, { status: 404 });
  }

  return NextResponse.json(component);
}
*/

export const apiInfo = "Contoh API Route untuk menyajikan data komponen secara dinamis.";
