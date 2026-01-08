import { useState } from "react";
import "./Destination.css";

const destinationData = [
  {
    id: 1,
    name: "MOON",
    img: "/destination/image-moon.png",
    desc: "See our planet as you’ve never seen it before. A perfect relaxing trip away to help regain perspective and come back refreshed. While you’re there, take in some history by visiting the Luna 2 and Apollo 11 landing sites.",
    distance: "384,400 km",
    travelTime: "3 days",
  },
  {
    id: 2,
    name: "MARS",
    img: "/destination/image-mars.png",
    desc: "Don’t forget to pack your hiking boots. You’ll need them to tackle Olympus Mons, the tallest planetary mountain in our solar system. It’s two and a half times the size of Everest!",
    distance: "225 MIL.KM",
    travelTime: "9 months",
  },
  {
    id: 3,
    name: "EUROPA",
    img: "/destination/image-europa.png",
    desc: "The smallest of the four Galilean moons orbiting Jupiter, Europa is a winter lover’s dream. With an icy surface, it’s perfect for a bit of ice skating, curling, hockey, or simple relaxation in your snug wintery cabin.",
    distance: "628 MIL.KM",
    travelTime: "3 years",
  },
  {
    id: 4,
    name: "TITAN",
    img: "/destination/image-titan.png",
    desc: "The only moon known to have a dense atmosphere other than Earth, Titan is a home away from home (just a few hundred degrees colder!). As a bonus, you get striking views of the Rings of Saturn.",
    distance: "1.6 BIL.KM",
    travelTime: "7 years",
  },
];

const Destination = () => {
  const [activeIndex, setActiveIndex] = useState(1);
  const active = destinationData[activeIndex - 1];

  return (
    <div className="destination">
      <div className="grid-container dest-container container">
        <div className="dest-heading col-4 col-md-8 col-lg-12">
          <h2 className="dest-heading__title">
            <span className="title-number">01</span> CHOSSE YOUR DESTINATION
          </h2>
        </div>

        <div className="image-container col-4 col-md-8 col-lg-6">
          <img src={active.img} alt="moon-picture" className="dest-image" />
        </div>

        <div className="dest-info col-4 col-md-8 col-lg-6">
          <div className="dest-list">
            {destinationData.map((item) => (
              <button
                key={item.name}
                className={`tab-btn ${item.id === activeIndex ? "active" : ""}`}
                onClick={() => setActiveIndex(item.id)}
              >
                {item.name.toUpperCase()}
              </button>
            ))}
          </div>
          <h1 className="dest-title">{active.name}</h1>
          <p className="dest-desc">{active.desc}</p>

          <hr />

          <div className="dest-stats">
            <div>
              <p className="dest-stats__title">AVG. DISTANCE</p>
              <h3 className="dest-stats__desc">{active.distance}</h3>
            </div>
            <div>
              <p className="dest-stats__title">EST. TRAVEL TIME</p>
              <h3 className="dest-stats__desc">{active.travelTime}</h3>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Destination;
