import mongoose from 'mongoose';

const registrationSchema = new mongoose.Schema(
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
  },
  {
    timestamps: true,
  }
);

registrationSchema.index({ player: 1, tournament: 1 }, { unique: true });

export default mongoose.model('Registration', registrationSchema);
