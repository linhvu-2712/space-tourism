import "./Home.css";
import "../../grid.css";

const Home = () => {
  return (
    <div className="home">
      <div className="main-content grid-container container">
        <div className="content col-4 col-md-8 col-lg-6">
          <p className="home-subtitle">SO, YOU WANT TO TRAVEL TO</p>
          <h1 className="home-title">Space</h1>
          <p className="desc">
            Let face it: if you want to go to space, you might as well genuinely
            go to ouuter space and not hover kind of the edge of it. Well sit
            back and relax because we'll give you a truly out of this world
            experience
          </p>
        </div>
        <div className="content-btn col-4 col-md-8 col-lg-6">
          <button className="explore-btn">Explore</button>
        </div>
      </div>
    </div>
  );
};

export default Home;
