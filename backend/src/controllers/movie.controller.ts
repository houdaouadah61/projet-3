import { Request, Response } from "express";
import Movie from "../models/movie.model";

// CREATE
export const createMovie = async (req: Request, res: Response) => {
  try {
    const movie = new Movie(req.body);
    const savedMovie = await movie.save();
    res.status(201).json(savedMovie);
  } catch (error) {
    res.status(500).json({ message: "Erreur création film", error });
  }
};

// READ ALL
export const getAllMovies = async (_req: Request, res: Response) => {
  try {
    const movies = await Movie.find();
    res.status(200).json(movies);
  } catch (error) {
    res.status(500).json({ message: "Erreur récupération films", error });
  }
};

// READ ONE
export const getMovieById = async (req: Request, res: Response) => {
  try {
    const movie = await Movie.findById(req.params.id);

    if (!movie) {
      return res.status(404).json({ message: "Film non trouvé" });
    }

    res.status(200).json(movie);
  } catch (error) {
    res.status(500).json({ message: "Erreur récupération film", error });
  }
};

// UPDATE
export const updateMovie = async (req: Request, res: Response) => {
  try {
    const updatedMovie = await Movie.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    if (!updatedMovie) {
      return res.status(404).json({ message: "Film non trouvé" });
    }

    res.status(200).json(updatedMovie);
  } catch (error) {
    res.status(500).json({ message: "Erreur mise à jour film", error });
  }
};

// DELETE
export const deleteMovie = async (req: Request, res: Response) => {
  try {
    const deletedMovie = await Movie.findByIdAndDelete(req.params.id);

    if (!deletedMovie) {
      return res.status(404).json({ message: "Film non trouvé" });
    }

    res.status(200).json({ message: "Film supprimé" });
  } catch (error) {
    res.status(500).json({ message: "Erreur suppression film", error });
  }
};
