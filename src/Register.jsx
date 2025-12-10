function loggedIn() {
  return (
    <>
      <div
        style={{
          display: "grid",
          padding: "20px",
          justifyContent: "center",
        }}
      >
        <input
          type="text"
          placeholder="Username"
          style={{
            textAlign: "center",
            margin: "5px",
            backgroundColor: "ligh",
          }}
        ></input>
        <input
          type="password"
          placeholder="Password"
          style={{
            textAlign: "center",
            margin: "5px",
          }}
        ></input>

        <input
          type="Confirm password"
          placeholder="Confirm Password"
          style={{
            textAlign: "center",
            margin: "5px",
          }}
        ></input>
        <button
          className="login"
          style={{
            textAlign: "center",
            margin: "5px",
          }}
        >
          Register
        </button>
      </div>
    </>
  );
}

export default loggedIn;
