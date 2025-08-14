import "./Facerecognition.css";

function Facerecognition({ imgUrl, boxes }) {
  if (!imgUrl) {
    return <div className="center">paste an image URL above.</div>;
  } else {
    return (
      <div className="face-container" style={{ position: "relative" }}>
        <img
          id="inputImage"
          src={imgUrl}
          alt="Detected face"
          style={{ width: "100%" }}
        />
        {boxes.map((box, index) => {
          const style = {
            position: "absolute",
            top: `${box.topRow * 100}%`,
            left: `${box.leftCol * 100}%`,
            width: `${(box.rightCol - box.leftCol) * 100}%`,
            height: `${(box.bottomRow - box.topRow) * 100}%`,
          };
          return <div key={index} className="bounding-box" style={style}></div>;
        })}
      </div>
    );
  }
}

export default Facerecognition;
