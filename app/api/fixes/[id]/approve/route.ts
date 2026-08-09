import { NextResponse } from "next/server";
import { db } from "@/database/db";

// POST /api/fixes/[id]/approve - approves a generated fix
export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const updatedFix = db.updateFixApproval(id, true);

    if (!updatedFix) {
      return NextResponse.json({ error: "Fix not found" }, { status: 404 });
    }

    return NextResponse.json({ success: true, fix: updatedFix });
  } catch (error) {
    return NextResponse.json({ error: "Failed to approve fix" }, { status: 500 });
  }
}
