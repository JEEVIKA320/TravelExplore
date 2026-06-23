function Contact(){
    return(
       <div className="contact-page">

      <div className="contact-header">

        <h1>Contact Us</h1>

        <p>
          Plan your next journey with Dream Travel.
        </p>

      </div>

      <div className="contact-container">

        {/* Left Side */}

        <div className="contact-info">

          <img
            src="https://images.unsplash.com/photo-1527631746610-bca00a040d60"
            alt="Travel"
          />

          <h2>Get In Touch</h2>

          <p>📧 dreamtravel@gmail.com</p>

          <p>📞 +91 9876543210</p>

          <p>📍 Chennai, Tamil Nadu</p>

        </div>

        {/* Right Side */}

        <div className="contact-form">

          <input type="text" placeholder="Enter Your Name" />

          <input type="email" placeholder="Enter Your Email" />

          <textarea
            rows="5"
            placeholder="Enter Your Message"
          ></textarea>

          <button>
            Send Message
          </button>

        </div>

      </div>

    </div>
    );
}
export default Contact;