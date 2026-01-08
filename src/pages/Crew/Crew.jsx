import { useEffect, useState } from "react";
import "./Crew.css";

const crewData = [
  {
    id: 1,
    position: "Commander",
    name: "Douglas Hurley",
    desc: "Douglas Gerald Hurley is an American engineer, former Marine Corps pilot and former NASA astronaut. He launched into space for the third time as commander of Crew Dragon Demo-2.",
    img: "/crew/image-douglas-hurley.png",
  },

  {
    id: 2,
    position: "Mission Specialist",
    name: "Mark Shutterworth",
    desc: "Mark Richard Shuttleworth is the founder and CEO of Canonical, the company behind the Linux-based Ubuntu operating system. Shuttleworth became the first South African to travel to space as a space tourist.",
    img: "/crew/image-mark-shuttleworth.png",
  },

  {
    id: 3,
    position: "Pilot",
    name: "Victor Glover",
    desc: "Pilot on the first operational flight of the SpaceX Crew Dragon to the International Space Station. Glover is a commander in the U.S. Navy where he pilots an F/A-18.He was a crew member of Expedition 64, and served as a station systems flight engineer.",
    img: "/crew/image-victor-glover.png",
  },

  {
    id: 4,
    position: "Flight engineer",
    name: "Anousheh Ansari",
    desc: "Anousheh Ansari is an Iranian American engineer and co-founder of Prodea Systems. Ansari was the fourth self-funded space tourist, the first self-funded woman to fly to the ISS, and the first Iranian in space.",
    img: "/crew/image-anousheh-ansari.png",
  },
];

const Crew = () => {
  const [activeIndex, setActiveIndex] = useState(1);
  const active = crewData[activeIndex - 1];

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex((prevIndex) => {
        return prevIndex === crewData.length ? 1 : prevIndex + 1;
      });
    }, 5000);

    return () => {
      clearInterval(interval);
    };
  }, [activeIndex]);

  return (
    <div>
      <div className="crew">
        <div className="grid-container crew-container container">
          <div className="col-4 col-md-8 col-lg-12">
            <h2 className="crew-heading__title">
              <span className="title-number">02</span>MEET YOUR CREW
            </h2>
          </div>

          <div className="crew-info col-4 col-md-8 col-lg-6">
            <div className="crew-position">{active.position}</div>
            <div className="crew-name">{active.name}</div>
            <div className="crew-desc">{active.desc}</div>
            <div className="dot-container">
              {crewData.map((item) => (
                <button
                  key={item.id}
                  className={`dot ${item.id === activeIndex ? "active" : ""}`}
                  onClick={() => setActiveIndex(item.id)}
                ></button>
              ))}
            </div>
          </div>

          <div className="crew-image col-4 col-md-8 col-lg-6">
            <img src={active.img} alt="crew-image" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Crew;