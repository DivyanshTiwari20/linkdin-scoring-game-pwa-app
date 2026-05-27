import mongoose, { Schema, model, models, Document } from "mongoose";

export interface IExperience {
  title: string;
  company: string;
  duration: string;
  dates: string;
  employmentType: string;
}

export interface IEducation {
  collegeName: string;
  degree: string;
  field: string;
  years: string;
}

export interface IUser extends Document {
  _id: mongoose.Types.ObjectId;
  linkedinId: string;
  name: string;
  headline: string;
  profilePicture: string;
  email: string;
  eloRating: number;
  swipeReceivedCount: number;
  rightSwipeReceivedCount: number;
  createdAt: Date;

  location?: string;
  currentRole?: string;
  currentCompany?: string;
  linkedinUrl?: string;

  experiences?: IExperience[];
  education?: IEducation[];
  skills?: string[];
  topSkills?: string[];
  certifications?: string[];
  languages?: string[];

  followers?: number;
  connections?: number;

  age?: number;
  gender?: "man" | "woman";
  site?: string;

  profileVibe?: string;
  founderProbability?: number;
  technicalDepthScore?: number;
  creativityScore?: number;
  corporateScore?: number;
  startupScore?: number;
  profileStrength?: string;
  roastLine?: string;
  firstImpression?: string;
}

const ExperienceSchema = new Schema<IExperience>({
  title: { type: String, required: true },
  company: { type: String, required: true },
  duration: { type: String, required: true },
  dates: { type: String, required: true },
  employmentType: { type: String, required: true },
});

const EducationSchema = new Schema<IEducation>({
  collegeName: { type: String, required: true },
  degree: { type: String, required: true },
  field: { type: String, required: true },
  years: { type: String, required: true },
});

const UserSchema = new Schema<IUser>({
  linkedinId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  headline: { type: String, required: true },
  profilePicture: { type: String, required: true },
  email: { type: String, required: true },
  eloRating: { type: Number, default: 1000 },
  swipeReceivedCount: { type: Number, default: 0 },
  rightSwipeReceivedCount: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now },

  location: { type: String },
  currentRole: { type: String },
  currentCompany: { type: String },
  linkedinUrl: { type: String },

  experiences: { type: [ExperienceSchema], default: [] },
  education: { type: [EducationSchema], default: [] },
  skills: { type: [String], default: [] },
  topSkills: { type: [String], default: [] },
  certifications: { type: [String], default: [] },
  languages: { type: [String], default: [] },

  followers: { type: Number },
  connections: { type: Number },

  age: { type: Number },
  gender: { type: String },
  site: { type: String },

  profileVibe: { type: String },
  founderProbability: { type: Number },
  technicalDepthScore: { type: Number },
  creativityScore: { type: Number },
  corporateScore: { type: Number },
  startupScore: { type: Number },
  profileStrength: { type: String },
  roastLine: { type: String },
  firstImpression: { type: String },
});

export const User = models.User || model<IUser>("User", UserSchema);

// LIBRARIES USED: mongoose
