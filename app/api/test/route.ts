import { supabase } from "@/lib/supabaseClient";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();
  const { student_id, subject_id } = body;

  const { error } = await supabase
    .from("attendance")
    .insert([{ student_id, subject_id }]);

  if (error) return NextResponse.json({ error }, { status: 400 });

  return NextResponse.json({ success: true });
}
