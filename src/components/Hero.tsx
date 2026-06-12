import kokerImg from '../assets/images/koker.png';

function Hero() {
  return (
    <div id="hero" className="hero" style={{ backgroundImage: `url(${kokerImg})` }}>
      <div className="hero-content">
        <h1>Taste the Tradition</h1>
        <p>Freshly made Ethiopian Koker — crispy outside, soft inside</p>
         <a href="#menu"><button>Order Now</button></a>
      </div>
    </div>
  );
}

export default Hero;