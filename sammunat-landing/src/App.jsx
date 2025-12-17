import Features from "./components/Features";

function App() {
  return (
    <div>
      {/* Hero Section */}
      <div
        style={{
          backgroundColor: "#1e1e1e",
          minHeight: "60vh",          // balanced hero height
          display: "flex",
          alignItems: "center",       // vertical centering
        }}
      >
        <div
          style={{
            maxWidth: "1100px",
            margin: "0 auto",
            padding: "0 20px",
            color: "#ffffff",
            width: "100%",
          }}
        >
          <h1
            style={{
              fontSize: "48px",
              marginBottom: "20px",
            }}
          >
            Welcome to Sammunat
          </h1>

          <p
            style={{
              fontSize: "18px",
              maxWidth: "600px",
              lineHeight: "1.6",
            }}
          >
            We help startups and businesses build modern, scalable web solutions.
          </p>

          <button
            style={{
              marginTop: "30px",
              padding: "12px 24px",
              backgroundColor: "#000",
              color: "#fff",
              border: "none",
              borderRadius: "6px",
              cursor: "pointer",
              fontSize: "16px",
            }}
          >
            Get Started
          </button>
        </div>
      </div>

      {/* Features Section */}
      <Features />
    </div>
  );
}

export default App;
