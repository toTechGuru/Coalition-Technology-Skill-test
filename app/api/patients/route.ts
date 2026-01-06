import { NextResponse } from "next/server";
import { normalizeCoalitionPatient, type CoalitionPatient } from "@/lib/coalition/patients";

export const runtime = "nodejs";

function getBasicAuthHeader(username: string, password: string) {
  const token = Buffer.from(`${username}:${password}`).toString("base64");
  return `Basic ${token}`;
}

export async function GET() {
  const baseUrl = process.env.COALITION_API_URL ?? "https://fedskillstest.coalitiontechnologies.workers.dev";
  const username = process.env.COALITION_API_USERNAME ?? "coalition";
  const password = process.env.COALITION_API_PASSWORD ?? "skills-test";

  const res = await fetch(`${baseUrl.replace(/\/$/, "")}/patients`, {
    headers: {
      Authorization: getBasicAuthHeader(username, password),
      Accept: "application/json",
    },
    cache: "no-store",
  });

  if (!res.ok) {
    return NextResponse.json(
      { error: `Coalition API error: ${res.status} ${res.statusText}` },
      { status: 502 },
    );
  }

  const data = (await res.json()) as CoalitionPatient[];
  const patients = Array.isArray(data) ? data.map(normalizeCoalitionPatient) : [];

  return NextResponse.json({ patients }, { status: 200 });
}


