import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabaseClient";

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const facilityId = searchParams.get("facility_id");

  let query = supabase
    .from("reservations")
    .select("*, facilities(name, location)")
    .order("reservation_date", { ascending: true });

  if (facilityId) {
    query = query.eq("facility_id", facilityId);
  }

  const { data, error } = await query;

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json(data);
}

export async function POST(request) {
  const body = await request.json();
  const {
    facility_id,
    user_name,
    purpose,
    reservation_date,
    start_time,
    end_time,
  } = body;

  if (!facility_id || !user_name || !purpose || !reservation_date || !start_time || !end_time) {
    return NextResponse.json(
      { error: "Semua kolom wajib diisi." },
      { status: 400 }
    );
  }

  // Cek bentrok jadwal pada fasilitas dan tanggal yang sama
  const { data: existing, error: checkError } = await supabase
    .from("reservations")
    .select("id, start_time, end_time")
    .eq("facility_id", facility_id)
    .eq("reservation_date", reservation_date)
    .neq("status", "rejected");

  if (checkError) {
    return NextResponse.json({ error: checkError.message }, { status: 500 });
  }

  const bentrok = (existing || []).some(
    (r) => start_time < r.end_time && end_time > r.start_time
  );

  if (bentrok) {
    return NextResponse.json(
      { error: "Jadwal bentrok dengan reservasi lain pada fasilitas ini." },
      { status: 409 }
    );
  }

  const { data, error } = await supabase
    .from("reservations")
    .insert([
      {
        facility_id,
        user_name,
        purpose,
        reservation_date,
        start_time,
        end_time,
        status: "pending",
      },
    ])
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json(data, { status: 201 });
}
