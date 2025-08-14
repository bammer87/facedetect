import { useState } from "react";

function Register({ onRouteChange, loadUser }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  const onNameChange = (event) => {
    setName(event.target.value);
  };

  const onEmailChange = (event) => {
    setEmail(event.target.value);
  };

  const onPasswordChange = (event) => {
    setPassword(event.target.value);
  };

  const onSubmitRegister = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setErrorMessage("please use a valid email address");
      return;
    }
    setErrorMessage("");
    fetch(
      "https://sleepy-anchorage-50039-17359d58b596.herokuapp.com/register",
      {
        method: "post",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name,
          email: email,
          password: password,
        }),
      }
    )
      .then((response) => response.json())
      .then((user) => {
        if (user.id) {
          loadUser(user);
          onRouteChange("home");
        }
      });
  };

  return (
    <div className="flex flex-col bg-gray-950 p-6 rounded-2xl">
      <h2 className="font-semibold text-2xl mb-2">Sign up Today!</h2>
      <div id="name-field" className="flex flex-col mb-4">
        <label htmlFor="username" className="mb-1">
          Name
        </label>
        <input
          onChange={(event) => onNameChange(event)}
          className="p-2 border-teal-600 border-2 rounded-lg"
          type="text"
          id="namde"
          name="username"
          placeholder="Name"
        />
      </div>

      <div id="email-field" className="flex flex-col mb-4">
        <label htmlFor="username" className="mb-1">
          Email
        </label>
        <input
          onChange={(event) => onEmailChange(event)}
          type="email"
          id="email"
          name="email"
          placeholder="Email"
          className="p-2 border-teal-600 border-2 rounded-lg"
        />
        {errorMessage && <p className="text-red-500">{errorMessage}</p>}
      </div>

      <div id="user-field" className="flex flex-col mb-4">
        <label htmlFor="username" className="mb-1">
          Password
        </label>
        <input
          onChange={(event) => onPasswordChange(event)}
          className="p-2 border-teal-600 border-2 rounded-lg"
          type="text"
          id="password"
          name="password"
          placeholder="Password"
        />
      </div>
      <div id="submit-btn">
        <button
          onClick={() => onSubmitRegister()}
          type="button"
          className="bg-teal-400 px-3 py-2 rounded-lg font-bold text-sm hover:bg-teal-300 cursor-pointer"
        >
          Register
        </button>
        <p
          onClick={() => onRouteChange("signin")}
          className="text-teal-400 mt-6 hover:text-teal-300 cursor-pointer"
        >
          Sign in
        </p>
      </div>
    </div>
  );
}

export default Register;
