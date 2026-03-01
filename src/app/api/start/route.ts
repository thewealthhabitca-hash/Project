import { NextRequest, NextResponse } from "next/server";
import { supabaseAdmin } from "@/lib/supabase-server";

/** Onboarding quiz payload — matches /start form. */
export type OnboardingPayload = {
  email: string;
  name?: string;
  goal: string;
  emergencyFund: string;
  hasDebt: "yes" | "no";
  debtAmount?: string;
  weeklyAmount: string;
};

/** Table: onboarding. Run in Supabase SQL editor:
create table onboarding (
  id uuid default gen_random_uuid() primary key,
  email text not null,
  name text,
  goal text,
  emergency_fund text,
  has_debt text,
  debt_amount text,
  weekly_amount text,
  created_at timestamptz default now()
);
*/
export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as OnboardingPayload;
    const email = body.email.trim().toLowerCase();
    if (!email) {
      return NextResponse.json(
        { error: "Email is required" },
        { status: 400 }
      );
    }

    if (!supabaseAdmin) {
      console.error("Supabase not configured");
      return NextResponse.json(
        { error: "Server not configured" },
        { status: 503 }
      );
    }

    const { data: exists } = await supabaseAdmin.rpc("onboarding_email_exists", {
      check_email: email,
    });

    if (exists === true) {
      return NextResponse.json({ ok: true, alreadyRegistered: true });
    }

    const { error } = await supabaseAdmin.from("onboarding").insert({
      email,
      name: body.name?.trim() || null,
      goal: body.goal || null,
      emergency_fund: body.emergencyFund || null,
      has_debt: body.hasDebt || null,
      debt_amount: body.hasDebt === "yes" ? (body.debtAmount?.trim() || null) : null,
      weekly_amount: body.weeklyAmount || null,
    });

    if (error) {
      if (error.code === "23505") {
        return NextResponse.json({ ok: true, alreadyRegistered: true });
      }
      console.error("Supabase insert error:", error);
      return NextResponse.json(
        { error: "Failed to save" },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json(
      { error: "Invalid request" },
      { status: 400 }
    );
  }
}
