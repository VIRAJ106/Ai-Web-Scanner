import { NextResponse } from "next/server";
import { db } from "@/database/db";

// POST /api/fixes/[id]/reject - rejects a generated fix
export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const updatedFix = db.updateFixApproval(id, false);

    if (!updatedFix) {
      return NextResponse.json({ error: "Fix not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, fix: updatedFix });
  } catch (error) {
    return NextResponse.json({ error: "Failed to reject fix" }, { status: 500 });
  }
}
