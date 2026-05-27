import mongoose, { Schema, model, models, Document, Types } from "mongoose";

export interface ISwipe extends Document {
  _id: mongoose.Types.ObjectId;
  swiperId: Types.ObjectId;
  targetId: Types.ObjectId;
  direction: "left" | "right";
  createdAt: Date;
}

const SwipeSchema = new Schema<ISwipe>({
  swiperId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  targetId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  direction: { type: String, enum: ["left", "right"], required: true },
  createdAt: { type: Date, default: Date.now },
});

// Compound unique index to prevent duplicate swipes between the same users
SwipeSchema.index({ swiperId: 1, targetId: 1 }, { unique: true });

export const Swipe = models.Swipe || model<ISwipe>("Swipe", SwipeSchema);

// LIBRARIES USED: mongoose
