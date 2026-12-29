
import "./App.css";

import { Routes, Route } from "react-router-dom";

import Home from "./components/pages/Home";
import AppLayout from "./components/layout/AppLayout";
import MovieReviews from "./components/pages/MovieReviews";
import MovieDetails from "./components/pages/MovieDetails";
import Payment from "./components/pages/Payment";
import Bookings from "./components/pages/Bookings";


function App() {
  
  return (
    <div className="app">
      <Routes>
        <Route element={<AppLayout />}>
        <Route path="/" element={<Home />} />

        <Route path="movies/:id" element={<MovieDetails />}>
          <Route path="reviews" element={<MovieReviews />} />
        </Route>

        <Route path="payment" element={<Payment />} />
        <Route path="bookings" element={<Bookings />} />
      </Route>
      </Routes>
    </div>
  );
}

export default App;
