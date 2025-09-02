
import React from 'react';
import './styles/Home.css';

const heroImage = "https://res.cloudinary.com/detdg5ymq/image/upload/v1755661787/hero_shkhl1.png";
const fiveImage = "https://res.cloudinary.com/detdg5ymq/image/upload/v1755892581/Screenshot_2025-08-22_at_2.55.42_PM_queclo.png";

export default function Home() {
  return (
    <>
      <section className="hero-section">
        <img src={heroImage} alt="Polaris Hero" className="hero-img" />
      </section>

      <section className="about-section">
        <div className="about-text">
          <h2>meet polaris</h2>
          <p>
            Polaris is a kpop cover dance group based in DFW, founded in 2018 and renamed in 2021.
            Starting as friends learning “Black Suit” by Super Junior, we’ve grown into a 16-member
            team known for elegance, confidence, and strong teamwork. Our group is reaching our 5 year
            milestone after our renaming, and has made tremendous growth on social media. In 2025, our
            team broke the milestone of achieving 4k subscribers on Youtube!
          </p>
          <a href="/members" className="learn-more-btn">learn about our members!</a>
        </div>
        <div className="about-image">
          <img src={fiveImage} alt="Polaris 5 Year" />
        </div>
      </section>
    </>
  );
}
