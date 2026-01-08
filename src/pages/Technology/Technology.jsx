import { useEffect, useState } from "react";
import "./Technology.css";

const technologyData = [
  {
    id: 1,
    device: "LAUNCH VEHICLE",
    desc: "A launch vehicle or carrier rocket is a rocket-propelled vehicle used to carry a payload from Earths surface to space, usually to Earth orbit or beyond. Our WEB-X carrier rocket is the most powerful in operation. Standing 150 metres tall, its quite an awe-inspiring sight on the launch pad!",
    img_landscape: "/technology/image-launch-vehicle-landscape.jpg",
    img_portrait: "/technology/image-launch-vehicle-portrait.jpg",
  },

  {
    id: 2,
    device: "SPACEPORT",
    desc: "A spaceport or cosmodrome is a site for launching (or receiving) spacecraft, by analogy to the seaport for ships or airport for aircraft. Based in the famous Cape Canaveral, our spaceport is ideally situated to take advantage of the Earth’s rotation for launch.!",
    img_landscape: "/technology/image-spaceport-landscape.jpg",
    img_portrait: "/technology/image-spaceport-portrait.jpg",
  },

  {
    id: 3,
    device: "SPACEPORT",
    desc: "A spaceport or cosmodrome is a site for launching (or receiving) spacecraft, by analogy to the seaport for ships or airport for aircraft. Based in the famous Cape Canaveral, our spaceport is ideally situated to take advantage of the Earth’s rotation for launch.!",
    img_landscape: "/technology/image-space-capsule-landscape.jpg",
    img_portrait: "/technology/image-space-capsule-portrait.jpg",
  },
];

const Technology = () => {
  const [activeIndex, setIndex] = useState(1);
  const active = technologyData[activeIndex - 1];

  const getDeviceType = () => {
    const width = window.innerWidth;
    if (width < 768) return "mobile";
    if (width < 992) return "tablet";
    return "desktop";
  };

  const [deviceType, setDeviceType] = useState(getDeviceType());

  useEffect(() => {
    const handleResize = () => setDeviceType(getDeviceType());
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div className="technology">
      <div className="grid-container container tech-container">
        <div className="tech-heading col-4 col-md-8 col-lg-12">
          <h2 className="tech-heading__title">
            <span className="title-number">03</span> SPACE LAUNCH 101
          </h2>
        </div>

        <div className="tech-info col-4 col-md-8 col-lg-12">
          <div className="tech-image col-lg-5">
            {deviceType === "mobile" && (
              <img src={active.img_landscape} alt={active.device} />
            )}

            {deviceType === "tablet" && (
              <img src={active.img_landscape} alt={active.device} />
            )}

            {deviceType === "desktop" && (
              <img src={active.img_portrait} alt={active.device} />
            )}
          </div>

          <div className="tech-detail col-lg-7">
            <div className="number-container container">
              {technologyData.map((item) => (
                <button
                  key={item.id}
                  className={`tech-number ${
                    item.id === activeIndex ? "active" : ""
                  }`}
                  onClick={() => setIndex(item.id)}
                >
                  {item.id}
                </button>
              ))}
            </div>

            <div className="tech-content ">
              <div className="tech-title">THE TERMINOLOGY...</div>
              <div className="tech-device">{active.device}</div>
              <div className="tech-desc">{active.desc}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Technology;
