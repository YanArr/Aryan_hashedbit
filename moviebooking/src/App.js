import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useNavigate,
  useParams,
} from "react-router-dom";

const movies = [
  { id: 1, title: "Inception", genre: "Sci-Fi", rating: "8.8", image: "https://tse1.mm.bing.net/th/id/OIP.SDLkOsgAz_CfDHY-4YhjaQHaEK?pid=Api&P=0&h=220" },
  { id: 2, title: "Interstellar", genre: "Sci-Fi", rating: "8.6", image: "https://tse1.mm.bing.net/th/id/OIP.IuuohBMqKkT8LCNUWL4W3QHaJQ?pid=Api&P=0&h=220" },
  { id: 3, title: "The Dark Knight", genre: "Action", rating: "9.0", image: "https://tse1.mm.bing.net/th/id/OIP.lCYQZpdqe5UK_DBQgWGfkQHaJ4?pid=Api&P=0&h=220" },
  { id: 4, title: "Tenet", genre: "Thriller", rating: "7.3", image: "https://tse2.mm.bing.net/th/id/OIP.0IVu-AC1Be7TXJ2b8RJejAHaLH?pid=Api&P=0&h=220" },
  { id: 5, title: "Avatar", genre: "Fantasy", rating: "7.8", image: "https://tse1.mm.bing.net/th/id/OIP.hCDRzT-8TXTHmVFZYs27mQHaJQ?pid=Api&P=0&h=220" },
  { id: 6, title: "Titanic", genre: "Romance", rating: "7.9", image: "https://tse1.mm.bing.net/th/id/OIP.qf3ZxqV5IzN2_bauAt6tAwHaLH?pid=Api&P=0&h=220" },
  { id: 7, title: "Avengers", genre: "Action", rating: "8.4", image: "https://tse4.mm.bing.net/th/id/OIP.DqBB7qa_vH9gvDT3EmjDKgHaJ4?pid=Api&P=0&h=220" },
  { id: 8, title: "Iron Man", genre: "Action", rating: "7.9", image: "https://tse2.mm.bing.net/th/id/OIP.nhGKi8NnjEX01SvbnByPFQHaLH?pid=Api&P=0&h=220" },
  { id: 9, title: "Doctor Strange", genre: "Fantasy", rating: "7.5", image: "https://tse3.mm.bing.net/th/id/OIP.vwr9Kr9Tcd8Vr0CURioQRQHaLH?pid=Api&P=0&h=220" },
  { id: 10, title: "Black Panther", genre: "Action", rating: "7.3", image: "https://tse3.mm.bing.net/th/id/OIP.tnzR4SNgzUnPCIB1fFa16QHaLH?pid=Api&P=0&h=220" },
  { id: 11, title: "Thor", genre: "Action", rating: "7.0", image: "https://tse4.mm.bing.net/th/id/OIP.gjm438Vs581Q2CA8bkk8aQHaLc?pid=Api&P=0&h=220" },
  { id: 12, title: "Spider-Man", genre: "Action", rating: "8.2", image: "https://tse1.mm.bing.net/th/id/OIP.opUNdjlwTirKH-_3LyCE6QHaK0?pid=Api&P=0&h=220" },
  { id: 13, title: "Guardians", genre: "Comedy", rating: "8.0", image: "https://tse1.mm.bing.net/th/id/OIP.NeSAIbgII9P8sH9oVqMaqAHaKf?pid=Api&P=0&h=220" },
  { id: 14, title: "Captain America", genre: "Action", rating: "7.8", image: "https://tse3.mm.bing.net/th/id/OIP.Rj445AFR_99Coys2OYf2swHaLH?pid=Api&P=0&h=220" },
  { id: 15, title: "Eternals", genre: "Sci-Fi", rating: "6.3", image: "https://tse2.mm.bing.net/th/id/OIP.HTWpGTwDvwO0-_nzDPY5fgHaLp?pid=Api&P=0&h=220" },
  { id: 16, title: "Ant-Man", genre: "Comedy", rating: "7.3", image: "https://tse2.mm.bing.net/th/id/OIP.lipH8gTMGCJ0C9PqkfjUsQHaK-?pid=Api&P=0&h=220" },
];

const S = {
  page: {
    minHeight: "100vh",
    background: "#0a0a0f",
    color: "#fff",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  navbar: {
    background: "rgba(10,10,15,0.95)",
    borderBottom: "1px solid rgba(255,200,0,0.15)",
    padding: "16px 40px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    position: "sticky",
    top: 0,
    zIndex: 100,
    backdropFilter: "blur(12px)",
  },
  logo: {
    fontSize: "22px",
    fontWeight: "800",
    color: "#ffd700",
    letterSpacing: "2px",
    textDecoration: "none",
  },
  container: {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "40px 24px",
  },
  heading: {
    fontSize: "32px",
    fontWeight: "700",
    marginBottom: "8px",
    color: "#fff",
  },
  subheading: {
    color: "#888",
    marginBottom: "36px",
    fontSize: "15px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
    gap: "24px",
  },
  card: {
    background: "#13131a",
    borderRadius: "14px",
    overflow: "hidden",
    border: "1px solid rgba(255,255,255,0.06)",
    cursor: "pointer",
    transition: "transform 0.2s, box-shadow 0.2s",
  },
  cardImg: {
    width: "100%",
    height: "240px",
    objectFit: "cover",
    display: "block",
  },
  cardBody: {
    padding: "14px",
  },
  cardTitle: {
    fontSize: "14px",
    fontWeight: "700",
    color: "#fff",
    marginBottom: "6px",
  },
  badge: {
    display: "inline-block",
    padding: "3px 8px",
    borderRadius: "20px",
    fontSize: "11px",
    fontWeight: "600",
    background: "rgba(255,215,0,0.12)",
    color: "#ffd700",
    marginBottom: "10px",
  },
  rating: {
    fontSize: "12px",
    color: "#ffd700",
    marginBottom: "12px",
  },
  btnPrimary: {
    width: "100%",
    padding: "9px",
    background: "linear-gradient(135deg, #ffd700, #ff8c00)",
    color: "#000",
    border: "none",
    borderRadius: "8px",
    fontWeight: "700",
    fontSize: "13px",
    cursor: "pointer",
    letterSpacing: "0.5px",
  },
  btnSecondary: {
    padding: "12px 28px",
    background: "transparent",
    color: "#ffd700",
    border: "2px solid #ffd700",
    borderRadius: "10px",
    fontWeight: "700",
    fontSize: "15px",
    cursor: "pointer",
    marginRight: "12px",
  },
  btnBook: {
    padding: "14px 36px",
    background: "linear-gradient(135deg, #ffd700, #ff8c00)",
    color: "#000",
    border: "none",
    borderRadius: "10px",
    fontWeight: "800",
    fontSize: "16px",
    cursor: "pointer",
  },
};

// Navbar
function Navbar() {
  return (
    <nav style={S.navbar}>
      <Link to="/" style={S.logo}>🎬 CINEBOOK</Link>
      <span style={{ color: "#555", fontSize: "13px" }}>Your Movie Booking Platform</span>
    </nav>
  );
}

// Page 1: Movie List
function MovieList() {
  return (
    <div style={S.page}>
      <Navbar />
      <div style={S.container}>
        <h1 style={S.heading}>Now Showing</h1>
        <p style={S.subheading}>Pick a movie and book your seat instantly</p>
        <div style={S.grid}>
          {movies.map((movie) => (
            <div
              key={movie.id}
              style={S.card}
              onMouseEnter={e => {
                e.currentTarget.style.transform = "translateY(-6px)";
                e.currentTarget.style.boxShadow = "0 16px 40px rgba(255,215,0,0.15)";
              }}
              onMouseLeave={e => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "none";
              }}
            >
              <img src={movie.image} alt={movie.title} style={S.cardImg} />
              <div style={S.cardBody}>
                <div style={S.cardTitle}>{movie.title}</div>
                <div style={S.badge}>{movie.genre}</div>
                <div style={S.rating}>⭐ {movie.rating} / 10</div>
                <Link to={`/movie/${movie.id}`}>
                  <button style={S.btnPrimary}>View Details</button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Page 2: Movie Details
function MovieDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const movie = movies.find((m) => m.id === parseInt(id));
  if (!movie) return <h2 style={{ color: "#fff", padding: "40px" }}>Movie not found</h2>;

  return (
    <div style={S.page}>
      <Navbar />
      <div style={{ ...S.container, maxWidth: "700px" }}>
        <button onClick={() => navigate("/")} style={{ ...S.btnSecondary, marginBottom: "28px" }}>← Back</button>
        <div style={{
          background: "#13131a",
          borderRadius: "20px",
          overflow: "hidden",
          border: "1px solid rgba(255,255,255,0.07)",
        }}>
          <img src={movie.image} alt={movie.title} style={{ width: "100%", height: "360px", objectFit: "cover" }} />
          <div style={{ padding: "32px" }}>
            <div style={S.badge}>{movie.genre}</div>
            <h2 style={{ fontSize: "32px", fontWeight: "800", margin: "8px 0 12px", color: "#fff" }}>{movie.title}</h2>
            <div style={{ color: "#ffd700", fontSize: "18px", marginBottom: "16px" }}>⭐ {movie.rating} / 10</div>
            <p style={{ color: "#aaa", lineHeight: "1.7", marginBottom: "28px" }}>
              Experience the magic of <strong style={{ color: "#fff" }}>{movie.title}</strong> on the big screen.
              An unforgettable cinematic journey awaits you. Grab your popcorn and book your seat now!
            </p>
            <button style={S.btnBook} onClick={() => navigate(`/book/${movie.id}`)}>
              🎟️ Book Seat
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// Page 3: Booking Form
function BookingForm({ setBookingData }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const movie = movies.find((m) => m.id === parseInt(id));
  const [form, setForm] = useState({ name: "", email: "", mobile: "" });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const bookingId = Math.floor(Math.random() * 1000000);
    setBookingData({ ...form, bookingId, movie: movie?.title });
    navigate("/confirmation");
  };

  const inputStyle = {
    width: "100%",
    padding: "14px 16px",
    background: "#1e1e28",
    border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: "10px",
    color: "#fff",
    fontSize: "15px",
    marginBottom: "16px",
    outline: "none",
    boxSizing: "border-box",
  };

  return (
    <div style={S.page}>
      <Navbar />
      <div style={{ ...S.container, maxWidth: "500px" }}>
        <button onClick={() => navigate(-1)} style={{ ...S.btnSecondary, marginBottom: "28px" }}>← Back</button>
        <div style={{ background: "#13131a", borderRadius: "20px", padding: "36px", border: "1px solid rgba(255,255,255,0.07)" }}>
          <h2 style={{ fontSize: "26px", fontWeight: "800", marginBottom: "4px", color: "#fff" }}>Book Your Seat</h2>
          <p style={{ color: "#888", marginBottom: "28px" }}>🎬 {movie?.title}</p>

          <form onSubmit={handleSubmit}>
            <label style={{ color: "#aaa", fontSize: "12px", letterSpacing: "1px" }}>FULL NAME</label>
            <input type="text" name="name" placeholder="John Doe" value={form.name} onChange={handleChange} required style={inputStyle} />

            <label style={{ color: "#aaa", fontSize: "12px", letterSpacing: "1px" }}>EMAIL ADDRESS</label>
            <input type="email" name="email" placeholder="john@email.com" value={form.email} onChange={handleChange} required style={inputStyle} />

            <label style={{ color: "#aaa", fontSize: "12px", letterSpacing: "1px" }}>MOBILE NUMBER</label>
            <input type="tel" name="mobile" placeholder="+91 98765 43210" value={form.mobile} onChange={handleChange} required style={inputStyle} />

            <button type="submit" style={{ ...S.btnBook, width: "100%", marginTop: "8px" }}>
              Confirm Booking 🎟️
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

// Page 4: Confirmation
function Confirmation({ bookingData }) {
  if (!bookingData) return <h2 style={{ color: "#fff", padding: "40px" }}>No booking found</h2>;

  return (
    <div style={S.page}>
      <Navbar />
      <div style={{ ...S.container, maxWidth: "500px" }}>
        <div style={{
          background: "#13131a",
          borderRadius: "20px",
          padding: "44px 36px",
          textAlign: "center",
          border: "1px solid rgba(255,215,0,0.2)",
          boxShadow: "0 0 60px rgba(255,215,0,0.07)",
        }}>
          <div style={{ fontSize: "64px", marginBottom: "16px" }}>🎉</div>
          <h2 style={{ fontSize: "28px", fontWeight: "800", color: "#ffd700", marginBottom: "8px" }}>Booking Confirmed!</h2>
          <p style={{ color: "#888", marginBottom: "32px" }}>Your seat has been reserved successfully</p>

          <div style={{ background: "#1e1e28", borderRadius: "14px", padding: "24px", textAlign: "left", marginBottom: "28px" }}>
            {[
              ["🎬 Movie", bookingData.movie || "N/A"],
              ["🎫 Booking ID", `#${bookingData.bookingId}`],
              ["👤 Name", bookingData.name],
              ["📧 Email", bookingData.email],
              ["📱 Mobile", bookingData.mobile],
            ].map(([label, value]) => (
              <div key={label} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
                <span style={{ color: "#888", fontSize: "14px" }}>{label}</span>
                <span style={{ color: "#fff", fontWeight: "600", fontSize: "14px" }}>{value}</span>
              </div>
            ))}
          </div>

          <Link to="/">
            <button style={S.btnBook}>← Back to Movies</button>
          </Link>
        </div>
      </div>
    </div>
  );
}

// Main App
function App() {
  const [bookingData, setBookingData] = useState(null);
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MovieList />} />
        <Route path="/movie/:id" element={<MovieDetails />} />
        <Route path="/book/:id" element={<BookingForm setBookingData={setBookingData} />} />
        <Route path="/confirmation" element={<Confirmation bookingData={bookingData} />} />
      </Routes>
    </Router>
  );
}

export default App;