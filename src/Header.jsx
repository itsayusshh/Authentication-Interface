import Register from "./Register.jsx";

let isloggedIn = false;

function form() {
  if (isloggedIn === false) {
    return <Register />;
  } else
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
          <button
            className="login"
            style={{
              textAlign: "center",
              margin: "5px",
            }}
          >
            Login
          </button>
        </div>
      </>
    );
}

export default form;
