import Player from '../models/Player.js';
import ApiError from '../utils/ApiError.js';

export const createPlayer = async (req, res, next) => {
  try {
    const { name, email, country } = req.body;

    const player = await Player.create({
      name,
      email,
      country,
    });

    res.status(201).json({
      success: true,
      message: 'Player created successfully',
      data: player,
    });
  } catch (error) {
    next(error);
  }
};

export const searchPlayers = async (req, res, next) => {
  try {
    const { name } = req.query;

    const query = {};
    if (name) {
      query.name = { $regex: name, $options: 'i' };
    }

    const players = await Player.find(query).sort({ name: 1 });

    res.status(200).json({
      success: true,
      count: players.length,
      data: players,
    });
  } catch (error) {
    next(error);
  }
};
