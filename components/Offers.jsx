function Offers() {
  return (
    <section id="offers" className="offers" data-aos="fade-up">
      <div className="offers-container">
        <div className="offers">
          <div
            className="offers-text"
            data-aos="fade-right"
            data-aos-delay="200"
          >
            <h1 className="section-title">See your entire day at a glance</h1>
            <p>
              No switching tabs or digging through lists. Every meeting,
              workshop, and task stays visible and perfectly organized in one
              timeline.
            </p>
          </div>
          <div
            className="offers-img"
            data-aos="fade-right"
            data-aos-delay="200"
          >
            <img src="/images/glance.png" alt="" />
          </div>
        </div>
        <div className="offers reverse">
          <div
            className="reverse-text"
            data-aos="fade-left"
            data-aos-delay="200"
          >
            <h1 className="section-title">Automatic time zone handling</h1>
            <p>
              Automatically handles time zones in the background so everyone
              joins the meeting at the right time, stress free.
            </p>
          </div>
          <div
            className="offers-img"
            data-aos="fade-right"
            data-aos-delay="200"
          >
            <img src="/images/zone.png" alt="" />
          </div>
        </div>
        <div className="offers">
          <div
            className="offers-text"
            data-aos="fade-right"
            data-aos-delay="200"
          >
            <h1 className="section-title">
              Smart color coded meeting time blocks
            </h1>
            <p>
              Color coded meetings show type, duration, attendees, and platform
              so you understand everything at a glance.
            </p>
          </div>
          <div
            className="offers-img"
            data-aos="fade-right"
            data-aos-delay="200"
          >
            <img src="/images/blocks.png" alt="" />
          </div>
        </div>
      </div>
    </section>
  );
}

export default Offers;
