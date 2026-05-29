import { createContext, useReducer } from "react";
import { useEffect } from "react";
import { useState } from "react";
import axios from "axios";

export const MovieContext = createContext();

const movieReducer = (state, action) => {
  switch (action.type) {
    case "LoadMovies":
      return [...action.payload];
    default:
      return state;
  }
};

export default function MovieProvider({ children }) {
  const [movieList, dispatch] = useReducer(movieReducer, []);

  useEffect(() => {
    const getMovies = async () => {
      const response = await axios.get("/api/movies");
      console.log(response.data);
      const action = { type: "LoadMovies", payload: response.data };
      dispatch(action);
    };
    getMovies();
  }, []);

  return (
    <MovieContext.Provider value={{ movieList, dispatch }}>
      {children}
    </MovieContext.Provider>
  );
}
