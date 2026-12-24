
import "./App.css";

import { Routes, Route } from "react-router-dom";

import Header from "./components/shared/Header";
import Home from "./components/pages/Home";
import MovieDetails from "./components/pages/MovieDetails";


function App() {
  
  return (
    <div className="app">
      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/movies/:id" element={<MovieDetails />} />
      </Routes>
    </div>
  );
}

export default App;
