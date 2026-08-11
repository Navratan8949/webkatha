import React from "react";
import "./contactus.css";
import { useState } from "react";

const ContactUs = () => {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const form = e.target as HTMLFormElement;
    const formData = new FormData(form);

    try {
      const response = await fetch("https://formspree.io/f/xnqeqnke", {
        method: "POST",
        body: formData,
        headers: {
          Accept: "application/json",
        },
      });

      if (response.ok) {
        setSubmitted(true);
        form.reset();
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch (error) {
      alert("There was a problem submitting your form. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="contact-us-area">
      <div className="container">
        <div className="section-header text-center mb-5">
          <span className="sub-heading">Get In Touch</span>
          <h2>
            <span className="highlight">Connect</span> With Us
          </h2>
          <p>
            Let&apos;s discuss how we can help your business stand out in the
            digital crowd
          </p>
        </div>

        <div className="row align-items-stretch">
          <div className="col-lg-5">
            <div className="contact-info">
              <div className="brand-tagline">
                <h3>
                  We&apos;d love to hear from{" "}
                  <span className="highlight">you</span>
                </h3>
                <p>
                  Reach out today and let&apos;s create something amazing
                  together.
                </p>
              </div>

              <div className="contact-item">
                <div className="icon-box">
                  <span className="icon">
                    <i className="ri-phone-line"></i>
                  </span>
                </div>
                <div className="content">
                  <h4>Contact:</h4>
                  <p>8696607292, 8905110657</p>
                </div>
              </div>

              <div className="contact-item">
                <div className="icon-box">
                  <span className="icon">
                    <i className="ri-mail-line"></i>
                  </span>
                </div>
                <div className="content">
                  <h4>Email id:</h4>
                  <p>webkatha365@gmail.com</p>
                </div>
              </div>

              <div className="social-media">
                <h4>Connect with us on social:</h4>
                <div className="social-icons">
                  <a
                    href="https://www.facebook.com/profile.php?id=61554991797154"
                    className="social-icon"
                    aria-label="Facebook"
                  >
                    <i className="ri-facebook-fill"></i>
                  </a>
                  <a
                    href=" https://www.instagram.com/web.katha/"
                    className="social-icon"
                    aria-label="Instagram"
                  >
                    <i className="ri-instagram-line"></i>
                  </a>
                  <a
                    href=" https://www.linkedin.com/company/web-katha/"
                    className="social-icon"
                    aria-label="LinkedIn"
                  >
                    <i className="ri-linkedin-fill"></i>
                  </a>
                  <a
                    href="https://api.whatsapp.com/send/?phone=918696607292&text&type=phone_number&app_absent=0"
                    className="social-icon"
                    aria-label="Twitter"
                  >
                    <i className="ri-whatsapp-fill"></i>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="col-lg-7">
            <div className="contact-form-wrapper">
              <div className="form-header">
                <div className="form-icon">
                  <i className="ri-mail-send-line"></i>
                </div>
                <h2 className="form-title">Let&apos;s Start a Conversation</h2>
                <p className="form-subtitle">
                  Fill out the form below and we&apos;ll get back to you within
                  24 hours
                </p>
              </div>

              {submitted ? (
                <div className="success-message">
                  <div className="success-icon">
                    <i className="ri-check-line"></i>
                  </div>
                  <h3>Thank you for your message!</h3>
                  <p>We have received your inquiry and will respond shortly.</p>
                  <button
                    className="btn btn-secondary mt-3"
                    onClick={() => setSubmitted(false)}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form
                  className="contact-form"
                  onSubmit={handleSubmit}
                  action="https://formspree.io/f/xnqeqnke"
                  method="POST"
                >
                  <div className="row">
                    <div className="col-md-6">
                      <div className="form-group mb-4">
                        <label htmlFor="name">
                          <i className="ri-user-line"></i> Name
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          id="name"
                          name="name"
                          placeholder="Enter your Name here"
                          required
                        />
                      </div>
                    </div>

                    <div className="col-md-6">
                      <div className="form-group mb-4">
                        <label htmlFor="email">
                          <i className="ri-mail-line"></i> Email id
                        </label>
                        <input
                          type="email"
                          className="form-control"
                          id="email"
                          name="email"
                          placeholder="Enter your Email id here"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="form-group mb-4">
                    <label htmlFor="mobile">
                      <i className="ri-smartphone-line"></i> Mobile no
                    </label>
                    <input
                      type="tel"
                      className="form-control"
                      id="mobile"
                      name="mobile"
                      placeholder="Enter your Mobile no here"
                      required
                    />
                  </div>

                  <div className="form-group mb-4">
                    <label htmlFor="message">
                      <i className="ri-message-2-line"></i> Message
                    </label>
                    <textarea
                      className="form-control"
                      id="message"
                      name="message"
                      placeholder="How can we help you?"
                      required
                    ></textarea>
                  </div>

                  <div className="form-features">
                    <div className="feature">
                      <i className="ri-timer-line"></i>
                      <span>Quick response</span>
                    </div>
                    <div className="feature">
                      <i className="ri-lock-line"></i>
                      <span>Secure submission</span>
                    </div>
                    <div className="feature">
                      <i className="ri-customer-service-2-line"></i>
                      <span>24/7 support</span>
                    </div>
                  </div>

                  <div className="button-group">
                    <button
                      type="submit"
                      className="btn btn-submit"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? (
                        <>
                          <i className="ri-loader-4-line animate-spin"></i>{" "}
                          Sending...
                        </>
                      ) : (
                        <>
                          <i className="ri-send-plane-line"></i> Submit
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="decoration">
        <div className="paper-plane">
          <svg
            width="150"
            height="150"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M21 5L2 12.5L9 13.5M21 5L18.5 20L9 13.5M21 5L9 13.5"
              stroke="#000"
              strokeWidth="1"
              fill="none"
            />
          </svg>
        </div>
        <div className="shape shape-1"></div>
        <div className="shape shape-2"></div>
        <div className="dots-pattern left-dots"></div>
        <div className="dots-pattern right-dots"></div>
      </div>
    </section>
  );
};

export default ContactUs;
