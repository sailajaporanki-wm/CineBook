
import "./App.css";

import { Routes, Route } from "react-router-dom";

import Header from "./components/shared/Header";
import Home from "./components/pages/Home";
import AppLayout from "./components/layout/AppLayout";
import MovieReviews from "./components/pages/MovieReviews";
import MovieDetails from "./components/pages/MovieDetails";


function App() {
  
  return (
    <div className="app">
      <Header />

      <Routes>
        <Route element={<AppLayout />}>
        <Route path="/" element={<Home />} />

        <Route path="movies/:id" element={<MovieDetails />}>
          <Route path="reviews" element={<MovieReviews />} />
        </Route>
      </Route>
      </Routes>
    </div>
  );
}

export default App;
