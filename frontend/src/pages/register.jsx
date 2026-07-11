function Register() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Register</h2>

      <input
        type="text"
        placeholder="Username"
        style={{ display: "block", marginBottom: "10px" }}
      />

      <input
        type="email"
        placeholder="Email"
        style={{ display: "block", marginBottom: "10px" }}
      />

      <input
        type="password"
        placeholder="Password"
        style={{ display: "block", marginBottom: "10px" }}
      />

      <button>Register</button>
    </div>
  );
}

export default Register;