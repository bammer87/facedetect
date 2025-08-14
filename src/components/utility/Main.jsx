function Main({ children }) {
  return (
    <div className="w-100% p-6 bg-gray-800 h-[calc(100vh-100px)] flex flex-col justify-center items-center gap-6">
      {children}
    </div>
  );
}

export default Main;
