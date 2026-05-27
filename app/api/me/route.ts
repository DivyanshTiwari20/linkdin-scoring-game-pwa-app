import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import { User } from "@/lib/models/User";

interface CustomSession {
  user: {
    id: string;
    eloRating: number;
    name?: string | null;
    email?: string | null;
    image?: string | null;
  };
}

export async function GET() {
  try {
    const session = (await getServerSession(authOptions)) as CustomSession | null;

    if (!session || !session.user || !session.user.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();

    const currentUser = await User.findById(session.user.id);
    if (!currentUser) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Compute percentile: (users with eloRating lower than current / total users) * 100
    const lowerEloCount = await User.countDocuments({
      eloRating: { $lt: currentUser.eloRating },
    });
    const totalUsers = await User.countDocuments();

    // Floor percentile or round it. A user in a database of 1 will be 100th percentile.
    const percentileVal = totalUsers > 1 ? (lowerEloCount / (totalUsers - 1)) * 100 : 100;
    const percentile = Math.min(100, Math.max(0, Math.round(percentileVal)));

    return NextResponse.json({
      user: currentUser,
      percentile,
    });
  } catch (error) {
    console.error("Me API Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

// LIBRARIES USED: next-auth, mongoose
