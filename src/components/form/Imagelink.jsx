function Imagelink({ inputChange, changeCount }) {
  return (
    <>
      <h1 className="text-xl font-bold text-center mb-4">
        This magic brain will detect faces in your images
      </h1>
      <div className="flex gap-3">
        <input
          type="text"
          placeholder="Type your URL here"
          className="bg-gray-600 p-3 rounded-lg sm:w-xl image-input"
        />
        <button
          onClick={() => {
            inputChange();
            changeCount();
          }}
          className="bg-teal-500 p-3 rounded-lg hover:bg-teal-400 font-bold cursor-pointer transition-all duration-300"
        >
          Detect
        </button>
      </div>
    </>
  );
}

export default Imagelink;
