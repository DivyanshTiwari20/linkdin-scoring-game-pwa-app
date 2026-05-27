import { NextResponse } from "next/server";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { connectDB } from "@/lib/mongodb";
import { User } from "@/lib/models/User";
import { Swipe } from "@/lib/models/Swipe";
import { mockProfiles } from "@/lib/mockData";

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

    const currentUserId = session.user.id;
    await connectDB();

    // Check if the database needs seeding with the new 21 mock profiles
    const mockCount = await User.countDocuments({ linkedinId: { $regex: /^dummy_/ } });
    if (mockCount < mockProfiles.length) {
      // Clear out the old incomplete or famous mock profiles
      await User.deleteMany({ linkedinId: { $regex: /^(mock_|dummy_)/ } });
      
      // Filter out the current user's profile if their linkedinId happens to match any mock ID
      const filteredMocks = mockProfiles.filter(p => p.linkedinId !== session.user.id);
      await User.insertMany(filteredMocks);
    }

    // Find all targetIds the current user has already swiped
    const swipedRecords = await Swipe.find({ swiperId: currentUserId }).select("targetId").lean();
    const swipedIds = swipedRecords.map((s) => s.targetId);

    // Return 10 User documents where _id is NOT in that swiped list AND _id is not the current user, sorted by eloRating descending
    const profiles = await User.find({
      _id: { $nin: [...swipedIds, currentUserId] },
    })
      .sort({ eloRating: -1 })
      .limit(10)
      .lean();

    return NextResponse.json({ profiles });
  } catch (error) {
    console.error("Queue API Error:", error);
    return NextResponse.json({ error: "Internal Server Error" }, { status: 500 });
  }
}

// LIBRARIES USED: next-auth, mongoose
