import Register from "./Register.jsx";

let isloggedIn = true;

let signUp = window.location.pathname;

if (signUp === "/sign-up") {
  isloggedIn = false;
}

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
            <p>
              <a href="/sign-up"> click here </a> to sign up
            </p>
        </div>
      </>
    );
}

export default form;
