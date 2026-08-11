import SlideUp from "@utils/animations/slideUp";

const Hero = () => {
  return (
    <section id="home" className="main-hero-area">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-12">
            <SlideUp className="hero-content position-relative">
              <h2>
                {" "}
                <span style={{ color: "#FF4F01" }}>Helping</span> You Stand Out
                in the Digital <span style={{ color: "#FF4F01" }}>Crowd</span>{" "}
              </h2>
              <p>
                At Web Katha, we build brands, boost visibility, and craft
                digital journeys that drive real results — with content, code &
                creativity that clicks.
              </p>
              <div className="hero-btns">
                <a
                  href="https://api.whatsapp.com/send/?phone=918696607292&text&type=phone_number&app_absent=0"
                  className="theme-btn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Let’s Connect
                </a>
                {/* <Link to="book" smooth={true} className="theme-btn differenct-color">Book a free call</Link> */}
              </div>

              <div className="dot-shape">
                <img src="/images/shapes/shape1.png" alt="Shape" />
              </div>
              <div className="dot-shape2">
                <img src="/images/shapes/shape2.png" alt="Shape" />
              </div>
            </SlideUp>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
