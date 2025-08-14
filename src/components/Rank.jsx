function Rank({ name, entries }) {
  return (
    <div className="font-medium text-xl text-center mt-8 text-teal-300">
      <h2>
        {name}, you have found faces in {entries}{" "}
        {entries === 1 ? "photo" : "photos"}
      </h2>
    </div>
  );
}

export default Rank;
