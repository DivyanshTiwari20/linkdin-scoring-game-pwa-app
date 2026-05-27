import { AuthOptions, DefaultSession, DefaultUser } from "next-auth";
import LinkedInProvider from "next-auth/providers/linkedin";
import { connectDB } from "./mongodb";
import { User } from "./models/User";

declare module "next-auth" {
  interface Session {
    user: {
      id: string;
      eloRating: number;
    } & DefaultSession["user"];
  }

  interface User extends DefaultUser {
    id?: string;
    eloRating?: number;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    id: string;
    eloRating: number;
  }
}

interface LinkedInOIDCProfile {
  sub: string;
  name: string;
  given_name?: string;
  family_name?: string;
  email: string;
  email_verified?: boolean;
  picture?: string;
  locale?: { country: string; language: string };
}

export const authOptions: AuthOptions = {
  providers: [
    LinkedInProvider({
      clientId: process.env.LINKEDIN_CLIENT_ID || "",
      clientSecret: process.env.LINKEDIN_CLIENT_SECRET || "",
      // LinkedIn OIDC requires client_secret_post, not the default client_secret_basic
      client: { token_endpoint_auth_method: "client_secret_post" },
      // Use LinkedIn's OpenID Connect discovery document for all endpoint resolution
      wellKnown:
        "https://www.linkedin.com/oauth/.well-known/openid-configuration",
      issuer: "https://www.linkedin.com/oauth",
      authorization: {
        params: {
          scope: "openid profile email",
          response_type: "code",
        },
      },
      // Map LinkedIn OIDC claims to the next-auth User object
      profile(profile: LinkedInOIDCProfile) {
        return {
          id: profile.sub,
          name: profile.name,
          email: profile.email,
          image: profile.picture,
        };
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async jwt({ token, user, account }) {
      try {
        if (account && user) {
          await connectDB();

          // With OIDC, user.id is the LinkedIn 'sub' claim
          const linkedinId = user.id;
          const name = user.name || "Anonymous Member";
          const email = user.email || "";
          
          // Generate a random avatar using DiceBear based on their unique linkedinId
          const profilePicture = `https://api.dicebear.com/7.x/notionists/svg?seed=${linkedinId}`;
          const headline = "Professional";

          let mongoUser = await User.findOne({ linkedinId });

          if (!mongoUser) {
            mongoUser = await User.create({
              linkedinId,
              name,
              headline,
              profilePicture,
              email,
              eloRating: 1000,
              swipeReceivedCount: 0,
              rightSwipeReceivedCount: 0,
              createdAt: new Date(),
              // Mock AI fields for newly registered real users
              profileVibe: "Curious new member",
              founderProbability: Math.floor(Math.random() * 50) + 10,
              technicalDepthScore: Math.floor(Math.random() * 60) + 20,
              creativityScore: Math.floor(Math.random() * 70) + 30,
              corporateScore: Math.floor(Math.random() * 60) + 40,
              startupScore: Math.floor(Math.random() * 70) + 20,
              profileStrength: "Beginner",
              roastLine: "Just signed up and already judging everyone else.",
              firstImpression: "A mysterious newcomer to the tech scene.",
              skills: ["React", "JavaScript", "Next.js"],
              topSkills: ["React", "Next.js"],
              followers: Math.floor(Math.random() * 500) + 50,
              connections: Math.floor(Math.random() * 300) + 100,
            });
          } else {
            // Ensure the profile picture is forced to the generated avatar
            mongoUser.profilePicture = profilePicture;
            mongoUser.email = email;
            
            // Retroactively add AI fields if missing
            if (!mongoUser.profileVibe) {
                mongoUser.profileVibe = "Curious new member";
                mongoUser.founderProbability = Math.floor(Math.random() * 50) + 10;
                mongoUser.technicalDepthScore = Math.floor(Math.random() * 60) + 20;
                mongoUser.creativityScore = Math.floor(Math.random() * 70) + 30;
                mongoUser.corporateScore = Math.floor(Math.random() * 60) + 40;
                mongoUser.startupScore = Math.floor(Math.random() * 70) + 20;
                mongoUser.profileStrength = "Beginner";
                mongoUser.roastLine = "Just signed up and already judging everyone else.";
                mongoUser.firstImpression = "A mysterious newcomer to the tech scene.";
                mongoUser.skills = ["React", "JavaScript", "Next.js"];
                mongoUser.topSkills = ["React", "Next.js"];
                mongoUser.followers = Math.floor(Math.random() * 500) + 50;
                mongoUser.connections = Math.floor(Math.random() * 300) + 100;
            }
            await mongoUser.save();
          }

          token.id = mongoUser._id.toString();
          token.eloRating = mongoUser.eloRating;
        }
      } catch (err) {
        console.error("Error in NextAuth JWT Callback database sync:", err);
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id;
        session.user.eloRating = token.eloRating;
      }
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET,
  pages: {
    signIn: "/login",
  },
  debug: true,
};

// LIBRARIES USED: next-auth, mongoose
