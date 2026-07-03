import { NextResponse } from "next/server";
import { supabase } from "@/lib/supabaseClient";

export async function GET(request, { params }) {
  const { data, error } = await supabase
    .from("reservations")
    .select("*, facilities(name, location)")
    .eq("id", params.id)
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 404 });
  }
  return NextResponse.json(data);
}

export async function PUT(request, { params }) {
  const body = await request.json();
  const { user_name, purpose, reservation_date, start_time, end_time, status } = body;

  const { data, error } = await supabase
    .from("reservations")
    .update({ user_name, purpose, reservation_date, start_time, end_time, status })
    .eq("id", params.id)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json(data);
}

export async function DELETE(request, { params }) {
  const { error } = await supabase.from("reservations").delete().eq("id", params.id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ success: true });
}
