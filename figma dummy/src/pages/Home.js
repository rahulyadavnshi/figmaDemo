import Navbar from "../components/Navbar";

function Home() {
  return (
    <>
      <Navbar />

      <div className="hero">
        <h1>Smart Financial Decisions, Simplified</h1>
        <p>Track loans, manage credit & grow smarter.</p>
        <button>Get Started</button>
      </div>

      <div className="features">
        <div className="card">Loan Tracking</div>
        <div className="card">Credit Insights</div>
        <div className="card">Secure Platform</div>
      </div>
    </>
  );
}

export default Home;