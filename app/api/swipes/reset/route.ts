import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import { Swipe } from "@/lib/models/Swipe";
import { User } from "@/lib/models/User";

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();

    const currentUserId = session.user.id;

    // Delete all swipe history for this user
    await Swipe.deleteMany({ swiperId: currentUserId });

    // Optional: Reset user's received swipe counts if we wanted to fully wipe stats, 
    // but the user just wants to see profiles again, so we just clear their outgoing swipes.

    return NextResponse.json({ success: true, message: "Swipes reset successfully." });
  } catch (error) {
    console.error("Error resetting swipes:", error);
    return NextResponse.json(
      { error: "Failed to reset swipes" },
      { status: 500 }
    );
  }
}
