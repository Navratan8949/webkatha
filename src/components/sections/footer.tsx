const Footer = () => {
  return (
    <footer
      style={{
        backgroundColor: "#191919",
        padding: "20px 0",
        textAlign: "center",
      }}
    >
      <div style={{ maxWidth: "1140px", margin: "0 auto", padding: "0 15px", alignItems:"center" }}>
        <h3
          style={{
            color: "#ff5e14",
            fontSize: "24px",
            marginBottom: "15px",
          }}
        >
          Engage with us socially
        </h3>

        <div style={{ marginBottom: "15px", alignItems:"center"}}>
        
          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/company/web-katha/"
            style={{
              display: "inline-block",
              margin: "0 10px",
              textDecoration: "none",
            }}
          >
            <div
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                backgroundColor: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <img 
                src="images/iconssocial/linkedin.png" 
                alt="LinkedIn" 
                width="24" 
                height="24"
                style={{ fill: "#191919" }}
              />
            </div>
          </a>

          {/* Facebook */}
          <a
            href="https://www.facebook.com/profile.php?id=61554991797154"
            style={{
              display: "inline-block",
              margin: "0 10px",
              textDecoration: "none",
            }}
          >
            <div
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                backgroundColor: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <img 
                src="images/iconssocial/facebook.png" 
                alt="Facebook" 
                width="24" 
                height="24"
                style={{ fill: "#191919" }}
              />
            </div>
          </a>

          {/* Email */}
          <a
            href="mailto:webkhata365@gmail.com"
            style={{
              display: "inline-block",
              margin: "0 10px",
              textDecoration: "none",
            }}
          >
            <div
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                backgroundColor: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <img 
                src="images/iconssocial/gmail.png" 
                alt="Email" 
                width="24" 
                height="24"
                style={{ fill: "#191919" }}
              />
            </div>
          </a>

          {/* Instagram */}
          <a
            href="https://www.instagram.com/web.katha/"
            style={{
              display: "inline-block",
              margin: "0 10px",
              textDecoration: "none",
            }}
          >
            <div
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                backgroundColor: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <img 
                src="images/iconssocial/instagram.png" 
                alt="Instagram" 
                width="24" 
                height="24"
                style={{ fill: "#191919" }}
              />
            </div>
          </a>
            {/* WhatsApp */}
          <a
            href="https://api.whatsapp.com/send/?phone=918696607292&text&type=phone_number&app_absent=0"
            style={{
              display: "inline-block",
              margin: "0 10px",
              textDecoration: "none",
            }}
          >
            <div
              style={{
                width: "40px",
                height: "40px",
                borderRadius: "50%",
                backgroundColor: "white",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <img 
                src="images/iconssocial/whatsapp.png" 
                alt="WhatsApp" 
                width="24" 
                height="24"
                style={{ fill: "#191919" }}
              />
            </div>
          </a>
        </div>

        <div style={{ marginBottom: "8px" }}>
          <a
            href="#"
            style={{
              color: "#777",
              fontSize: "14px",
              textDecoration: "none",
            }}
          >
            privacy & policy
          </a>
        </div>

        <div
          style={{
            color: "#777",
            fontSize: "14px",
          }}
        >
          Copyright @ Web Katha. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;