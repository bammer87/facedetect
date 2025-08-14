import { useState } from "react";

function Signin({ onRouteChange, loadUser }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const onEmailChange = (event) => {
    setEmail(event.target.value);
  };

  const onPasswordChange = (event) => {
    setPassword(event.target.value);
  };

  const onSubmitSignIn = () => {
    fetch("https://sleepy-anchorage-50039-17359d58b596.herokuapp.com/signin", {
      method: "post",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: email,
        password: password,
      }),
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.id) {
          loadUser(data);
          onRouteChange("home");
        } else {
          setErrorMessage("incorrect email or password");
        }
      });
  };

  return (
    <div className="flex flex-col bg-gray-950 p-6 rounded-2xl">
      <h2 className="font-semibold text-2xl mb-2">Welcome</h2>
      <div id="user-field" className="flex flex-col mb-4">
        <label htmlFor="username" className="mb-1">
          Email
        </label>
        <input
          onChange={(event) => onEmailChange(event)}
          className="p-2 border-teal-600 border-2 rounded-lg"
          type="email"
          id="email"
          name="email"
          placeholder="Email"
        />
      </div>
      <div id="email-field" className="flex flex-col mb-4">
        <label htmlFor="email" className="mb-1">
          Password
        </label>
        <input
          onChange={(event) => onPasswordChange(event)}
          type="password"
          id="password"
          name="password"
          placeholder="Password"
          className="p-2 border-teal-600 border-2 rounded-lg"
        />
        {errorMessage && <p className="text-red-500 mt-2">{errorMessage}</p>}
      </div>
      <div id="submit-btn">
        <button
          onClick={() => onSubmitSignIn()}
          type="button"
          className="bg-teal-400 px-3 py-2 rounded-lg font-bold text-sm hover:bg-teal-300 cursor-pointer"
        >
          Sign in
        </button>
        <p
          onClick={() => onRouteChange("register")}
          className="text-teal-400 mt-6 hover:text-teal-300 cursor-pointer"
        >
          register
        </p>
      </div>
    </div>
  );
}

export default Signin;
