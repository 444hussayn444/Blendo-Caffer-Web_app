import { useState } from "react";
import "./slider.css";
import Img1 from "../assets/as.jpg";
import Img2 from "../assets/b.jpg";
import Img3 from "../assets/unnamed.jpg";
import Img4 from "../assets/products/images.jpeg";
import Img5 from "../assets/products/p2.jpeg";
import Img6 from "../assets/products/p1.jpg";
import { FaArrowAltCircleRight } from "react-icons/fa";
import { FaArrowAltCircleLeft } from "react-icons/fa";

const Slider = () => {
  const images = [Img1, Img2, Img3];
  const images2 = [Img4, Img5, Img6];

  const [p, setP] = useState(0);

  const handel_slider_right = () => {
    if (p < 2) {
      setP((prev) => prev + 1);
    } else {
      setP(0);
    }
  };

  const handel_slider_left = () => {
    if (p > 0) {
      setP((prev) => prev - 1);
    } else {
      setP(2);
    }
  };

  return (
    <div className="slider-container">
      <h1 className="Title">BLENDO</h1>
      <div className="container-of-sliders">
        <div className="arrow-slider" onClick={handel_slider_left}>
          <FaArrowAltCircleLeft className="icon" />
        </div>
        <img className="Img" src={images[p]} alt="img" />
        <div className="arrow-slider" onClick={handel_slider_right}>
          <FaArrowAltCircleRight className="icon" />
        </div>
      </div>
      <hr />
      <h1 className="Title">BLENDO DRINKS</h1>
      <div className="more">
        {images2.map((i, index) => {
          return <img src={i} id={index} alt="img" />;
        })}
      </div>
    </div>
  );
};
export default Slider;
