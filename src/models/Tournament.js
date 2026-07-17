import mongoose from 'mongoose';

const tournamentSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Tournament name is required'],
      trim: true,
    },
    maxPlayers: {
      type: Number,
      required: [true, 'Max players is required'],
      min: [1, 'Max players must be greater than 0'],
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model('Tournament', tournamentSchema);
