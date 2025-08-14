function Spacebetween({ children }) {
  return (
    <div className="flex flex-row justify-between p-6 bg-gray-950">
      {children}
    </div>
  );
}

export default Spacebetween;
