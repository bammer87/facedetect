import "./App.css";
import { useState } from "react";
import Spacebetween from "./components/utility/Spacebetween";
import Logo from "./components/Logo";
import Navigation from "./components/nav/Navigation";
import Main from "./components/utility/main";
import Imagelink from "./components/form/Imagelink";
import Rank from "./components/Rank";
import Facerecognition from "./components/Facerecognition";
import Signin from "./components/signin/signin";
import Register from "./components/register/Register";

function App() {
  const [imgOutput, setImgOuput] = useState("");
  const [route, setRoute] = useState("signin");
  const [isSignedIn, setIsSignedIn] = useState(false);
  const [user, setUser] = useState({
    id: "",
    name: "",
    email: "",
    entries: 0,
    joined: "",
  });
  const [boxes, setBoxes] = useState([]);

  const initialState = () => {
    setImgOuput("");
    setIsSignedIn(false);
    setBoxes([]);
    setUser({
      id: "",
      name: "",
      email: "",
      entries: 0,
      joined: "",
    });
  };

  const loadUser = (data) => {
    setUser({
      id: data.id,
      name: data.name,
      email: data.email,
      entries: data.entries,
      joined: data.joined,
    });
  };

  const onRouteChange = (input) => {
    input === "home" ? setIsSignedIn(true) : initialState();
    setRoute(input);
  };

  const submitImage = async (event) => {
    let imageUrl = document.querySelector(".image-input").value;
    setImgOuput(imageUrl);
    try {
      const response = await fetch(
        "https://sleepy-anchorage-50039-17359d58b596.herokuapp.com/image",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            input: imageUrl,
          }),
        }
      );
      const data = await response.json();
      if (data.boxes) {
        setBoxes(data.boxes);
        console.log("Server response:", data);
      } else {
        setBoxes([]);
      }
    } catch (err) {
      console.error("Error fetching bounding boxes:", err);
      setBoxes([]);
    }
  };

  const changeCount = () => {
    fetch(
      "https://sleepy-anchorage-50039-17359d58b596.herokuapp.com/imagecount",
      {
        method: "put",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: user.id,
        }),
      }
    )
      .then((response) => response.json())
      .then((count) => {
        setUser({ ...user, entries: count });
        console.log(user);
      })
      .catch((err) => {
        console.log(err);
      });
  };

  console.log("isSignedIn:", isSignedIn);

  return (
    <>
      <div className="wrapper">
        <Spacebetween>
          <Logo />
          <Navigation onRouteChange={onRouteChange} isSignedIn={isSignedIn} />
        </Spacebetween>
        <Main>
          {(() => {
            switch (route) {
              case "home":
                return (
                  <>
                    <Imagelink
                      inputChange={submitImage}
                      changeCount={changeCount}
                    />
                    <Rank name={user.name} entries={user.entries} />
                    <Facerecognition imgUrl={imgOutput} boxes={boxes} />
                  </>
                );
              case "register":
                return (
                  <>
                    <Register
                      onRouteChange={onRouteChange}
                      loadUser={loadUser}
                    />
                  </>
                );
              default:
                return (
                  <Signin onRouteChange={onRouteChange} loadUser={loadUser} />
                );
            }
          })()}
        </Main>
      </div>
    </>
  );
}

export default App;
