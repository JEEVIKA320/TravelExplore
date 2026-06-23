function Home(){
    return(
       
    <div>

      {/* Hero Section */}

      <div className="home-container">

        <div className="overlay">

          <h1>Explore The World</h1>

          <p>
            Discover beautiful places and enjoy amazing
            adventures with Dream Travel.
          </p>

          <div className="buttons">

            <button className="btn1">
              Book Now
            </button>

            <button className="btn2">
              Explore More
            </button>

          </div>

        </div>

      </div>

      {/* Travel Cards */}

      <div className="places-section">

        <h1>Popular Destinations</h1>

        <div className="places">

          <div className="card">

            <img
              src="https://images.unsplash.com/photo-1526772662000-3f88f10405ff"
              alt="Paris"
            />

            <h2>Paris</h2>

            <p>
              Experience the city of lights and beautiful culture.
            </p>

          </div>

          <div className="card">

            <img
              src="https://images.unsplash.com/photo-1506744038136-46273834b3fb"
              alt="Canada"
            />

            <h2>Canada</h2>

            <p>
              Explore mountains, forests, and peaceful lakes.
            </p>

          </div>

          <div className="card">

            <img
              src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1"
              alt="Bali"
            />

            <h2>Bali</h2>

            <p>
              Enjoy tropical beaches and relaxing vacations.
            </p>

          </div>

        </div>

      </div>

    </div>

    );
}
export default Home;