function Navigation({ onRouteChange, isSignedIn }) {
  if (isSignedIn) {
    return (
      <nav className="text-right text-lg font-semibold">
        <p
          onClick={() => onRouteChange("signin")}
          className="hover:text-teal-200 cursor-pointer"
        >
          sign out
        </p>
      </nav>
    );
  } else {
    return (
      <nav className="flex gap-6 text-right text-lg font-semibold">
        <p
          onClick={() => onRouteChange("signin")}
          className="hover:text-teal-200 cursor-pointer"
        >
          sign in
        </p>
        <p
          onClick={() => onRouteChange("register")}
          className="hover:text-teal-200 cursor-pointer"
        >
          register
        </p>
      </nav>
    );
  }
}

export default Navigation;
