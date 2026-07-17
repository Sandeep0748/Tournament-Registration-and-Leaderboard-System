import mongoose from 'mongoose';

const scoreSchema = new mongoose.Schema(
  {
    player: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Player',
      required: [true, 'Player is required'],
    },
    tournament: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Tournament',
      required: [true, 'Tournament is required'],
    },
    score: {
      type: Number,
      required: [true, 'Score is required'],
      min: [0, 'Score must be greater than or equal to 0'],
    },
  },
  {
    timestamps: true,
  }
);

scoreSchema.index({ player: 1, tournament: 1 }, { unique: true });

export default mongoose.model('Score', scoreSchema);
