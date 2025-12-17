function Features() {
  return (
    <div style={{ backgroundColor: "#f5f5f5" }}>
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "80px 20px",
          color: "#000",
        }}
      >
        <h2 style={{ textAlign: "center", marginBottom: "50px" }}>
          Our Features
        </h2>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: "30px",
            textAlign: "center",
          }}
        >
          <div>
            <h3>Fast Development</h3>
            <p>Build and launch products quickly.</p>
          </div>

          <div>
            <h3>Scalable Design</h3>
            <p>Grow your platform without limitations.</p>
          </div>

          <div>
            <h3>Reliable Support</h3>
            <p>We help you at every stage.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Features;
