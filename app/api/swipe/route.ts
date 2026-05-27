import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import { User } from "@/lib/models/User";
import { Swipe } from "@/lib/models/Swipe";
import mongoose from "mongoose";

interface SwipeRequestBody {
  targetId: string;
  direction: "left" | "right";
}

interface CustomSession {
  user: {
    id: string;
    eloRating: number;
    name?: string | null;
    email?: string | null;
    image?: string | null;
  };
}

export async function POST(request: NextRequest) {
  try {
    const session = (await getServerSession(authOptions)) as CustomSession | null;

    if (!session || !session.user || !session.user.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const swiperId = session.user.id;
    const body = (await request.json()) as SwipeRequestBody;
    const { targetId, direction } = body;

    if (!targetId || !direction || !["left", "right"].includes(direction)) {
      return NextResponse.json(
        { error: "Bad Request: Invalid targetId or direction" },
        { status: 400 }
      );
    }

    if (swiperId === targetId) {
      return NextResponse.json(
        { error: "Bad Request: You cannot swipe on yourself" },
        { status: 400 }
      );
    }

    await connectDB();

    // Check if target user exists
    const targetUser = await User.findById(targetId);
    if (!targetUser) {
      return NextResponse.json({ error: "Target user not found" }, { status: 404 });
    }

    // Check if swipe already exists to prevent duplicate swipes
    const existingSwipe = await Swipe.findOne({ swiperId, targetId });
    if (existingSwipe) {
      return NextResponse.json({ error: "Swipe already exists" }, { status: 409 });
    }

    // Save Swipe record
    const swipeRecord = new Swipe({
      swiperId: new mongoose.Types.ObjectId(swiperId),
      targetId: new mongoose.Types.ObjectId(targetId),
      direction,
    });
    await swipeRecord.save();

    // Compute rating change: +16 for right swipe, -8 for left swipe
    const eloChange = direction === "right" ? 16 : -8;
    const newRating = Math.max(0, targetUser.eloRating + eloChange);

    // Update target user stats
    targetUser.eloRating = newRating;
    targetUser.swipeReceivedCount += 1;
    if (direction === "right") {
      targetUser.rightSwipeReceivedCount += 1;
    }

    await targetUser.save();

    return NextResponse.json({
      success: true,
      newRating,
    });
  } catch (error) {
    console.error("Swipe POST API Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

// LIBRARIES USED: next-auth, mongoose
