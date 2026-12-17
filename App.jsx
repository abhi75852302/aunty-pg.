
import BookingForm from "./components/BookingForm";
import { useState, useEffect } from "react";
import {
  Menu, X, ArrowRight, MapPin, Wifi,
  Utensils, ShieldCheck, BedDouble
} from "lucide-react";
import "./App.css";

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [studentCount, setStudentCount] = useState(0);

  // Animated student counter
  useEffect(() => {
    let start = 0;
    const end = 5000;
    const duration = 2000;
    const increment = end / (duration / 20);

    const timer = setInterval(() => {
      start += increment;

      if (start >= end) {
        setStudentCount(end);
        clearInterval(timer);
      } else {
        setStudentCount(Math.floor(start));
      }
    }, 20);

    return () => clearInterval(timer);
  }, []);

  const rooms = [
    {
      name: "Single Sharing",
      description: "Your own private space for comfortable living.",
      price: "Contact for price",
      image: "/images/single-room.jpeg",
    },
    {
      name: "Double Sharing",
      description: "A comfortable room with a roommate.",
      price: "Contact for price",
      image: "/images/double-room.webp",
    },
    {
      name: "Triple Sharing",
      description: "Affordable student living with friends.",
      price: "Contact for price",
      image: "/images/triple-share.webp",
    },
  ];

  const facilities = [
    { icon: <Wifi />, name: "High-speed Wi-Fi" },
    { icon: <Utensils />, name: "Food Included" },
    { icon: <ShieldCheck />, name: "Safe Environment" },
    { icon: <BedDouble />, name: "Furnished Rooms" },
  ];

  const gallery = [
    { image: "/images/building.webp", title: "Our Residence", category: "Property" },
    { image: "/images/single-room.jpeg", title: "Single Sharing", category: "Rooms" },
    { image: "/images/double-room.webp", title: "Double Sharing", category: "Rooms" },
    { image: "/images/triple-share.webp", title: "Triple Sharing", category: "Rooms" },
    { image: "/images/mess.jpeg", title: "Dining Space", category: "Dining" },
    { image: "/images/gym.webp", title: "Fitness & Lifestyle", category: "Facilities" },
    { image: "/images/park.webp", title: "Green Surroundings", category: "Lifestyle" },
    { image: "/images/outside-supertech.webp", title: "Our Neighbourhood", category: "Location" },
  ];

  return (
    <>
      <nav className="navbar">
        <a href="#home" className="logo">AUNTY<span>PG.</span></a>

        <div className={`nav-links ${menuOpen ? "active" : ""}`}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#rooms" onClick={() => setMenuOpen(false)}>Rooms</a>
          <a href="#facilities" onClick={() => setMenuOpen(false)}>Facilities</a>
          <a href="#safety" onClick={() => setMenuOpen(false)}>Safety</a>
          <a href="#gallery" onClick={() => setMenuOpen(false)}>Gallery</a>
          <a href="#reviews" onClick={() => setMenuOpen(false)}>Reviews</a>
          <a href="#location" onClick={() => setMenuOpen(false)}>Location</a>
        </div>

        <a href="#contact" className="nav-button">Enquire Now ↗</a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      <main>
        {/* HERO */}
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="eyebrow">STUDENT LIVING · GREATER NOIDA</p>

            <h1>
              Find your space.
              <br />
              Feel <em>at home.</em>
            </h1>

            <p className="hero-description">
              More than just a place to stay. Discover comfortable
              student living, delicious food and a welcoming
              community at Aunty PG.
            </p>

            <div className="hero-buttons">
              <a href="#rooms" className="primary-button">
                Explore Rooms <ArrowRight size={18} />
              </a>
              <a href="#contact" className="text-button">
                Get in touch
              </a>
            </div>

            <div className="hero-location">
              <MapPin size={17} />
              Greater Noida, Uttar Pradesh
            </div>
          </div>

          <div className="hero-image">
            <img
              src="/images/building.webp"
              alt="Aunty PG residence"
            />
            <div className="image-caption">
              <span>YOUR SECOND HOME</span>
              <strong>Comfort begins here.</strong>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="intro" id="about">
          <p className="eyebrow">WELCOME TO AUNTY PG</p>
          <h2>A place where comfort meets community.</h2>
          <p>
            Whether you're starting university or looking for a
            better place to stay, Aunty PG makes student living
            comfortable and convenient.
          </p>
        </section>

        {/* STATISTICS */}
        <section className="stats-section">
          <div className="stats-container">
            <div className="stat-box">
              <h2>{studentCount.toLocaleString()}+</h2>
              <p>Students Welcomed</p>
            </div>

            <div className="stat-box">
              <h2>2012</h2>
              <p>Established</p>
            </div>

            <div className="stat-box">
              <h2>300m</h2>
              <p>From Galgotias</p>
            </div>

            <div className="stat-box">
              <h2>400m</h2>
              <p>From NIU</p>
            </div>
          </div>
        </section>

        {/* ROOMS */}
        <section className="rooms-section" id="rooms">
          <div className="section-heading">
            <div>
              <p className="eyebrow">FIND YOUR ROOM</p>
              <h2>Spaces made for you.</h2>
            </div>
            <p>Choose the room that suits your lifestyle.</p>
          </div>

          <div className="room-grid">
            {rooms.map((room) => (
              <article className="room-card" key={room.name}>
                <img src={room.image} alt={room.name} />
                <div className="room-info">
                  <h3>{room.name}</h3>
                  <p>{room.description}</p>
                  <div className="room-bottom">
                    <strong>{room.price}</strong>
                    <a href="#contact" aria-label={`Enquire about ${room.name}`}>
                      <ArrowRight />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* FACILITIES */}
        <section className="facilities" id="facilities">
          <div className="section-heading">
            <div>
              <p className="eyebrow">THE COMFORTS</p>
              <h2>Everything you need.</h2>
            </div>
          </div>

          <div className="facility-grid">
            {facilities.map((item) => (
              <div className="facility-card" key={item.name}>
                {item.icon}
                <h3>{item.name}</h3>
              </div>
            ))}
          </div>
        </section>

        {/* GALLERY */}
        <section className="gallery-section" id="gallery">
          <div className="section-heading">
            <div>
              <p className="eyebrow">A GLIMPSE OF AUNTY PG</p>
              <h2>Life at Aunty PG.</h2>
            </div>
            <p>A look at the spaces that make you feel at home.</p>
          </div>

          <div className="gallery-grid">
            {gallery.map((item) => (
              <article className="gallery-card" key={item.title}>
                <img src={item.image} alt={item.title} loading="lazy" />
                <div className="gallery-overlay">
                  <span>{item.category}</span>
                  <h3>{item.title}</h3>
                </div>
              </article>
            ))}
          </div>
          {/* SAFETY & TRUST */}
          <section className="trust-section" id="safety">
            <div className="section-heading">
              <div>
                <p className="eyebrow">YOUR COMFORT MATTERS</p>
                <h2>A safe place to call home.</h2>
              </div>
              <p>Thoughtful facilities and support for everyday student living.</p>
            </div>

            <div className="trust-grid">
              <article className="trust-card">
                <ShieldCheck />
                <h3>Separate Buildings</h3>
                <p>Separate accommodation for boys and girls.</p>
              </article>

              <article className="trust-card">
                <ShieldCheck />
                <h3>24/7 Security</h3>
                <p>CCTV cameras, security guards and entry records.</p>
              </article>

              <article className="trust-card">
                <ShieldCheck />
                <h3>Girls' Safety</h3>
                <p>Restricted access to the girls' building and caretaker support.</p>
              </article>

              <article className="trust-card">
                <Utensils />
                <h3>Separate Mess</h3>
                <p>Separate dining spaces for boys and girls, with daily meals.</p>
              </article>
            </div>
          </section>
        </section>

        {/* UNIVERSITIES */}
        <section className="universities-section" id="universities">
          <div className="section-heading">
            <div>
              <p className="eyebrow">YOUR CAMPUS, JUST MINUTES AWAY</p>
              <h2>Stay close to your university.</h2>
            </div>
          </div>

          <div className="university-grid">
            <article className="university-card">
              <img
                src="/images/galgotias-university.jpeg"
                alt="Galgotias University campus"
                loading="lazy"
              />
              <div className="university-info">
                <span className="university-distance">300 METRES AWAY</span>
                <h3>Galgotias University</h3>
                <p>Convenient accommodation close to your campus.</p>
              </div>
            </article>

            <article className="university-card">
              <img
                src="/images/noidainternationaluniversity.jpeg"
                alt="Noida International University campus"
                loading="lazy"
              />
              <div className="university-info">
                <span className="university-distance">400 METRES AWAY</span>
                <h3>Noida International University</h3>
                <p>Stay close to your university and student life.</p>
              </div>
            </article>
          </div>

          <p className="university-note">
            Distances as provided by Aunty PG.
          </p>
        </section>
        {/* GOOGLE REVIEWS */}
        <section className="reviews-section" id="reviews">
          <p className="eyebrow">STUDENT EXPERIENCES</p>
          <h2>Experiences that matter.</h2>
          <p className="reviews-description">
            Discover what students and families have shared about Aunty PG.
          </p>

          <div className="reviews-card">
            <div className="google-mark">G</div>
            <div>
              <h3>Find Aunty PG on Google</h3>
              <p>Read genuine reviews from our students and visitors.</p>
            </div>
            <a
              href="https://maps.app.goo.gl/LDuj7UhgpWpLi7Dj9"
              target="_blank"
              rel="noreferrer"
              className="review-button"
            >
              Read Google Reviews ↗
            </a>
          </div>
        </section>
        {/* LOCATION AND CONTACT */}
        <section className="contact-location-section" id="location">
          <div className="contact-location-content">
            <p className="eyebrow">FIND YOUR SECOND HOME</p>
            <h2>Close to campus. Close to comfort.</h2>
            <p>
              Find Aunty PG at Supertech Upcountry, Greater Noida,
              conveniently located near your university.
            </p>

            <div className="nearby-campus">
              <div>
                <strong>300 metres</strong>
                <span>Galgotias University</span>
              </div>
              <div>
                <strong>400 metres</strong>
                <span>Noida International University</span>
              </div>
            </div>

            <a
              href="https://maps.app.goo.gl/LDuj7UhgpWpLi7Dj9"
              target="_blank"
              rel="noreferrer"
              className="primary-button"
            >
              Get Directions ↗
            </a>
          </div>
        </section>

        {/* BOOKING FORM */}
        <BookingForm />
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="logo">AUNTY<span>PG.</span></a>
        <p>Comfortable student living in Greater Noida.</p>
        <span>© 2026 Aunty PG. All rights reserved.</span>
      </footer>
    </>
  );
}

export default App;
