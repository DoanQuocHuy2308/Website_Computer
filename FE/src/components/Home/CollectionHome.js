import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "../../pages/TrangChu/trangChu.scss";

const CollectionHome = () => {
  const imageList = [
    {
      id: 1,
      src: "/image/chude1.jpg",
      alt: "Đây là lý do chúng tôi chơi game",
    },
    {
      id: 2,
      src: "/image/chude2.png",
      alt: "Đây là lý do chúng tôi chơi game",
    },
    {
      id: 3,
      src: "/image/chude3.jpg",
      alt: "Đây là lý do chúng tôi chơi game",
    },
    {
      id: 4,
      src: "/image/chude4.jpg",
      alt: "Đây là lý do chúng tôi chơi game",
    },
    {
      id: 5,
      src: "/image/chude5.jpg",
      alt: "Đây là lý do chúng tôi chơi game",
    },
    {
      id: 6,
      src: "/image/chude6.jpg",
      alt: "Đây là lý do chúng tôi chơi game",
    },
    {
      id: 7,
      src: "/image/chude7.jpg",
      alt: "Đây là lý do chúng tôi chơi game",
    },
  ];

  const [index, setIndex] = useState(0);
  const handlePrev = () => {
    setIndex(index === 0 ? imageList.length - 3 : index - 1);
  };
  const handleNext = () => {
    setIndex(index === imageList.length - 3 ? 0 : index + 1);
  };

  return (
    <div className="carousel-container d-flex align-items-center">
      <button className="carousel-btn left-btn" onClick={handlePrev}>
        &#10094;
      </button>

      <div className="container image-carousel">
        <div className="row image-row">
          {imageList.slice(index, index + 3).map((item) => (
            <div key={item.id} className="col-md-4 col-sm-12">
              <div className="image-item">
                <img src={item.src} alt={item.alt} className="img-fluid" />
                <div className="image-alt">{item.alt}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <button className="carousel-btn right-btn" onClick={handleNext}>
        &#10095;
      </button>
    </div>
  );
};

export default CollectionHome;
