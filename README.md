# SwipeIn
<img width="1102" height="642" alt="Screenshot 2026-05-27 141814" src="https://github.com/user-attachments/assets/8b5b4941-ac55-45e5-919d-1219229feab3" />


**SwipeIn** is a playful, glassmorphic Progressive Web App (PWA) inspired by dating apps, but built for professional networking. Connect your LinkedIn profile and start swiping on other professionals. Discover their "Founder Energy," technical depth, and ELO ratings in a beautiful, anonymous, and engaging interface!

## ✨ Features

- **Tinder-style Swiping**: Swipe left to pass or right to upvote on professional profiles.
- **Anonymous Profiles**: Features stunning, unique avatars generated via DiceBear so users can focus on professional stats without bias.
- **AI-Powered Stats & Vibes**: Profiles include dynamic ELO ratings, percentile rankings, "Founder Energy" probabilities, and AI-generated roasts/vibes.
- **Glassmorphism UI**: A gorgeous, modern aesthetic featuring frosted glass effects, subtle background blurs, and smooth animations powered by Framer Motion.
- **Deep Dive View**: Double-tap or click a card to see a full-screen, detailed view of a user's experience, education, and top skills.
- **Secure Authentication**: NextAuth.js integration with LinkedIn for secure, seamless login.

## 🛠 Tech Stack

- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Avatars**: [React Nice Avatar](https://nice-avatar.dapi.to/) & DiceBear
- **Database**: [MongoDB](https://www.mongodb.com/) + Mongoose
- **Authentication**: [NextAuth.js](https://next-auth.js.org/) (LinkedIn Provider)

## 🚀 Getting Started

### Prerequisites

You will need the following environment variables set up in your `.env.local` (and in your production environment):

```env
MONGODB_URI=your_mongodb_connection_string
NEXTAUTH_URL=http://localhost:3000 # (Update to your production URL when deploying)
NEXTAUTH_SECRET=your_random_secret_string
LINKEDIN_CLIENT_ID=your_linkedin_client_id
LINKEDIN_CLIENT_SECRET=your_linkedin_client_secret
```

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/DivyanshTiwari20/linkdin-scoring-game-pwa-app.git
   cd linkdin-scoring-game-pwa-app
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) with your browser to see the app.

## 📱 Playing the Game

1. **Log in** with your LinkedIn account.
2. Head to the **Dashboard** to view your own ELO rating, total likes received, and AI vibe.
3. Click **Back to Swiping** to browse the queue.
4. **Swipe Right (Like)** or **Swipe Left (Nope)**. 
5. Want a fresh start? Hit the **Reset Swipe History** button on your Dashboard to play again!

## 🌐 Deployment

The easiest way to deploy this app is on [Vercel](https://vercel.com).
Don't forget to:
1. Add your Environment Variables in the Vercel dashboard.
2. Whitelist Vercel's IP (or allow all IPs `0.0.0.0/0`) in your MongoDB Atlas Network Access settings.
3. Add your Vercel production URL (e.g., `https://your-app.vercel.app/api/auth/callback/linkedin`) to your LinkedIn Developer Portal's authorized redirect URLs.

---

*Designed and built with modern web aesthetics.*
