"use client";
import CountUp from "react-countup";
import {
  FaStripe,
  FaShopify,
  FaAirbnb,
  FaAtlassian,
  FaSlack,
} from "react-icons/fa";
import { TbBrandZoom } from "react-icons/tb";

function Rate() {
  const rating = [
    {
      end: 78,
      sign: "%",
      description: "Faster Task Completion",
      decimals: 0,
      prefix: "",
    },
    {
      end: 52,
      sign: "%",
      description: "Increase in Team Productivity",
      decimals: 0,
      prefix: "",
    },
    {
      end: 3.2,
      sign: "x",
      description: "Better Project Visibility",
      decimals: 1,
      prefix: "",
    },
    {
      end: 37,
      sign: "%",
      description: "Customer Response Speed",
      decimals: 0,
      prefix: "+",
    },
  ];
  return (
    <section id="rate" className="rate" data-aos="fade-up">
      <div className="trusted-by">
        <p>Trusted by Teams at</p>
        <div className="trusted-logos">
          <span>
            <FaStripe size={50} />
          </span>
          <span>
            <TbBrandZoom size={28} />
            <span className="logo-text">zoom</span>
          </span>
          <span>
            <FaShopify size={30} />
            <span className="logo-text">shopify</span>
          </span>
          <span>
            <FaAirbnb size={30} />
            <span className="logo-text">airbnb</span>
          </span>
          <span>
            <FaAtlassian size={24} />
            <span className="logo-text atlassian">ATLASSIAN</span>
          </span>
          <span>
            <FaSlack size={30} />
            <span className="logo-text">slack</span>
          </span>
        </div>
        <hr />
      </div>
      <div className="rate-content">
        {rating.map((item, index) => (
          <div className="rate-item" key={index}>
            <h3>
              <CountUp
                end={item.end}
                decimals={item.decimals}
                prefix={item.prefix}
                duration={2.5}
                enableScrollSpy
                scrollSpyOnce
              />
              <span>{item.sign}</span>
            </h3>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
      <div className="rate-text" data-aos="fade-up" data-aos-delay="200">
        <h1>
          Designed to make your <br /> day feel lighter.
        </h1>
        <p>
          Kalender removes clutter so you can focus on what actually <br />
          matters, not managing calendars.
        </p>
      </div>
    </section>
  );
}

export default Rate;
