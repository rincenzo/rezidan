import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabaseClient";

export async function GET() {
  const { data, error } = await supabase
    .from("facilities")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json(data);
}

export async function POST(request) {
  const body = await request.json();
  const { name, location, capacity, description, image_url } = body;

  if (!name || !location || !capacity) {
    return NextResponse.json(
      { error: "Nama, lokasi, dan kapasitas wajib diisi." },
      { status: 400 }
    );
  }

  const { data, error } = await supabase
    .from("facilities")
    .insert([{ name, location, capacity, description, image_url }])
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json(data, { status: 201 });
}
