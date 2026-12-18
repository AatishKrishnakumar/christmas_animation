
import React, { useEffect, useState } from "react";
import { motion } from "motion/react";

import {
  FaSnowflake,
  FaGift,
  FaTree,
  FaHeart,
  FaMagic,
  FaShareAlt,
  FaClock,
  FaStar,
  FaMusic,
} from "react-icons/fa";

import santa from "./assets/santa.png";
import "./App.css";

const wishes = [
  "May your Christmas be filled with love, laughter, and endless happiness!",
  "Wishing you a magical Christmas and a wonderful New Year!",
  "May the spirit of Christmas bring peace and joy to your home!",
  "May your days be merry, bright, and full of beautiful memories!",
  "Sending you warm wishes and lots of Christmas magic!",
  "May this Christmas bring new hopes, dreams, and blessings!",
];

function App() {
  const [snowing, setSnowing] = useState(true);
  const [name, setName] = useState("");
  const [generatedWish, setGeneratedWish] = useState("");
  const [countdown, setCountdown] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  // Christmas countdown
  useEffect(() => {
    const updateCountdown = () => {
      const now = new Date();
      let christmas = new Date(now.getFullYear(), 11, 25);

      if (now >= christmas) {
        christmas = new Date(now.getFullYear() + 1, 11, 25);
      }

      const difference = christmas - now;

      setCountdown({
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / (1000 * 60)) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      });
    };

    updateCountdown();

    const timer = setInterval(updateCountdown, 1000);

    return () => clearInterval(timer);
  }, []);

  // Generate Christmas wish
  const generateWish = () => {
    const randomWish =
      wishes[Math.floor(Math.random() * wishes.length)];

    const finalWish = name.trim()
      ? `Dear ${name.trim()}, ${randomWish}`
      : randomWish;

    setGeneratedWish(finalWish);
  };

  // Share Christmas wish
  const shareWish = async () => {
    if (!generatedWish) return;

    try {
      if (navigator.share) {
        await navigator.share({
          title: "Christmas Wishes",
          text: generatedWish,
        });
      } else {
        await navigator.clipboard.writeText(generatedWish);
        alert("Christmas wish copied! You can now share it.");
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        alert("Unable to share the wish. Please try again.");
      }
    }
  };

  // Snowfall animation data
  const snowflakes = Array.from({ length: 60 }, (_, index) => ({
    id: index,
    left: `${Math.random() * 100}%`,
    duration: `${5 + Math.random() * 10}s`,
    delay: `${Math.random() * 8}s`,
    size: `${5 + Math.random() * 9}px`,
  }));

  return (
    <div className="christmas-site">

      {/* Snowfall */}
      {snowing && (
        <div className="snow-container">
          {snowflakes.map((flake) => (
            <span
              key={flake.id}
              className="snowflake"
              style={{
                left: flake.left,
                animationDuration: flake.duration,
                animationDelay: flake.delay,
                fontSize: flake.size,
              }}
            >
              ❄
            </span>
          ))}
        </div>
      )}

      {/* Navbar */}
      <nav className="navbar">
        <a href="#home" className="logo">
          <FaTree /> Christmas Magic
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#story">Story</a>
          <a href="#countdown">Countdown</a>
          <a href="#wishes">Wishes</a>
        </div>

        <button
          className="snow-toggle"
          onClick={() => setSnowing(!snowing)}
        >
          <FaSnowflake />
          {snowing ? "Snow ON" : "Snow OFF"}
        </button>
      </nav>

      {/* Hero Section */}
      <section className="hero" id="home">

        <div className="hero-content">
          <motion.p
            className="hero-subtitle"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            ✨ The most wonderful time of the year ✨
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2 }}
          >
            Merry <span>Christmas</span>
          </motion.h1>

          <motion.p
            className="hero-description"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7, duration: 1 }}
          >
            Let the magic of Christmas fill your heart
            with happiness, love, and joy.
          </motion.p>

          <motion.a
            href="#about"
            className="hero-button"
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
          >
            Explore Christmas <FaGift />
          </motion.a>
        </div>

       {/* Santa Animation */}
<div className="santa-animation">
  <img src={santa} alt="Santa Claus flying with gifts" />
</div>

        <div className="hero-decoration">
          <FaStar className="star star-one" />
          <FaStar className="star star-two" />
          <FaStar className="star star-three" />
        </div>
      </section>

      {/* About Christmas */}
      <section className="about section-padding" id="about">
        <div className="section-heading">
          <p>THE MAGIC OF THE SEASON</p>
          <h2>What is Christmas?</h2>
          <div className="heading-line"></div>
        </div>

        <div className="about-content">
          <motion.div
            className="about-image"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <img
              src="https://images.pexels.com/photos/14578367/pexels-photo-14578367.jpeg"
              alt="Beautiful Christmas decorations"
            />
          </motion.div>

          <motion.div
            className="about-text"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3>A Season of Love and Giving ❤️</h3>

            <p>
              Christmas is celebrated every year on December 25
              to commemorate the birth of Jesus Christ.
              It is a special season filled with love, kindness,
              happiness, and togetherness.
            </p>

            <p>
              Families and friends come together to decorate
              Christmas trees, exchange gifts, sing carols,
              share delicious food, and create unforgettable memories.
            </p>

            <p>
              Christmas reminds us that the greatest gifts are
              love, peace, kindness, and the joy of sharing.
            </p>

            <div className="about-highlight">
              <FaHeart />
              <span>Spread love. Share happiness. Celebrate together.</span>
            </div>
          </motion.div>
        </div>
      </section>

{/* Christmas Story */}
<section className="story-section section-padding" id="story">
  <div className="section-heading">
    <p>A STORY OF HOPE AND LOVE</p>
    <h2>The Christmas Story</h2>
    <div className="heading-line"></div>
  </div>

  <div className="story-content">
    <motion.div
      className="story-image"
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <img
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSevw4dHY3boqf5au71NDNh6JN7O9Y-D8pt3bIizHraViBGtfEhmp4e0qzV&s=10"
        alt="Beautiful Christmas night"
      />
    </motion.div>

    <motion.div
      className="story-text"
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <h3>A Night That Changed the World ✨</h3>

      <p>
        Long ago, in the little town of Bethlehem, a special
        child was born. His name was Jesus. Mary and Joseph
        welcomed him into the world in a humble manger.
      </p>

      <p>
        On that peaceful night, a bright star shone in the sky.
        Angels shared the wonderful news, and shepherds came
        to see the newborn baby. Wise men also followed the
        shining star to bring him gifts.
      </p>

      <p>
        This beautiful story reminds us that even the simplest
        moments can bring great joy and hope. Today, Christmas
        is celebrated around the world as a season of love,
        kindness, giving, and togetherness.
      </p>
    </motion.div>
  </div>
</section>


      {/* Christmas Gallery */}
      <section className="gallery section-padding">
        <div className="section-heading">
          <p>CAPTURE THE MAGIC</p>
          <h2>Christmas Moments</h2>
          <div className="heading-line"></div>
        </div>

        <div className="gallery-grid">
          <motion.div
            className="gallery-card"
            whileHover={{ scale: 1.04 }}
          >
            <img
              src="https://images.unsplash.com/photo-1543589077-47d81606c1bf?w=800"
              alt="Decorated Christmas tree"
            />
            <h3>Christmas Trees 🎄</h3>
          </motion.div>

          <motion.div
            className="gallery-card"
            whileHover={{ scale: 1.04 }}
          >
            <img
              src="https://images.unsplash.com/photo-1512909006721-3d6018887383?w=800"
              alt="Christmas gifts"
            />
            <h3>Christmas Gifts 🎁</h3>
          </motion.div>

          <motion.div
            className="gallery-card"
            whileHover={{ scale: 1.04 }}
          >
            <img
              src="https://images.unsplash.com/photo-1513297887119-d46091b24bfa?w=800"
              alt="Christmas lights"
            />
            <h3>Christmas Lights ✨</h3>
          </motion.div>
        </div>
      </section>

      {/* Countdown */}
      <section className="countdown-section section-padding" id="countdown">
        <div className="countdown-content">
          <FaClock className="countdown-icon" />

          <div className="section-heading">
            <p>THE MAGIC IS COMING</p>
            <h2>Christmas Countdown</h2>
            <div className="heading-line"></div>
          </div>

          <p className="countdown-description">
            Every second brings us closer to Christmas!
          </p>

          <div className="countdown-grid">
            <div className="countdown-card">
              <h3>{countdown.days}</h3>
              <p>Days</p>
            </div>

            <div className="countdown-card">
              <h3>{countdown.hours}</h3>
              <p>Hours</p>
            </div>

            <div className="countdown-card">
              <h3>{countdown.minutes}</h3>
              <p>Minutes</p>
            </div>

            <div className="countdown-card">
              <h3>{countdown.seconds}</h3>
              <p>Seconds</p>
            </div>
          </div>

          <p className="countdown-footer">
            🎄 Let the Christmas magic begin! 🎄
          </p>
        </div>
      </section>

      {/* Wish Generator */}
      <section className="wish-section section-padding" id="wishes">
        <div className="section-heading">
          <p>SHARE THE CHRISTMAS SPIRIT</p>
          <h2>Christmas Wish Generator</h2>
          <div className="heading-line"></div>
        </div>

        <div className="wish-content">
          <div className="wish-image">
            <img
              src="https://images.unsplash.com/photo-1513151233558-d860c5398176?w=900"
              alt="Christmas celebration"
            />
          </div>

          <div className="wish-form">
            <FaMagic className="wish-icon" />

            <h3>Create a Special Wish</h3>

            <p>
              Enter a name and generate a beautiful
              Christmas message to share with someone special.
            </p>

            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <button
              className="generate-button"
              onClick={generateWish}
            >
              <FaMagic /> Generate Wish
            </button>

            {generatedWish && (
              <motion.div
                className="generated-card"
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
              >
                <FaStar className="wish-star" />

                <h3>Merry Christmas!</h3>

                <p>{generatedWish}</p>

                <button
                  className="share-button"
                  onClick={shareWish}
                >
                  <FaShareAlt /> Share Wish
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* Final Message */}
      <section className="final-section">
        <FaGift className="final-gift" />

        <h2>May Your Christmas Be Magical!</h2>

        <p>
          Wishing you peace, love, happiness, and countless
          beautiful memories this Christmas.
        </p>

        <div className="final-icons">
          🎄 <FaHeart /> 🎁 <FaStar /> ❄️
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>
          Made with <FaHeart /> and Christmas Magic
        </p>

        <p>© 2026 Christmas Celebration</p>
      </footer>
    </div>
  );
}

export default App;
