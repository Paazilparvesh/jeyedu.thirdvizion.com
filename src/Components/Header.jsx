import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";

function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const [login, setLogin] = useState(false);
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");

  const navigate = useNavigate();

  const courseList = [
    { id: "1", slug: "domestic-it-help-desk-attendant", title: "Domestic IT Help Desk Attendant" },
    { id: "2", slug: "crm-domestic-non-voice", title: "CRM Domestic Non Voice" },
    { id: "3", slug: "handset-repair-engineering", title: "Handset Repair Engineering" },
    { id: "4", slug: "f-b-service-steward", title: "F & B Service Steward" },
    { id: "5", slug: "sewing-machine-operator", title: "Sewing Machine Operator" },
  ];

  useEffect(() => {
    const email = localStorage.getItem("userEmail");
    const name = localStorage.getItem("userName");

    if (email) {
      setUserEmail(email);
      setUserName(name || "User");
      setLogin(true);
    }
  }, []);

  const toggleMenu = () => setIsOpen(!isOpen);
  const toggleDropdown = () => setShowDropdown(!showDropdown);
  const closeDropdown = () => setShowDropdown(false);

  const getProfileRoute = () => (login ? "/student" : "/login");

  const handleLogout = () => {
    setShowConfirm(false);
    setTimeout(() => {
      localStorage.removeItem("userEmail");
      localStorage.removeItem("userName");
      setLogin(false);
      setUserEmail("");
      setUserName("");
      navigate("/");
    }, 200);
  };

  return (
    <nav className="fixed top-0 w-full z-50 flex items-center justify-between h-[60px] bg-white text-black shadow-md font-manrope">

      {/* Logo */}
      <h1 className="xl:text-3xl mx-10 text-orange-400 font-bold">
        <Link to="/">JET</Link>
      </h1>

      {/* Desktop Menu */}
      <div className="hidden lg:flex gap-14 text-lg xl:text-xl relative font-semibold">

        <Link to="/" className="hover:text-[#F97316]">Home</Link>

        <Link to="/about" className="hover:text-[#F97316]">About</Link>

        {/* Course Dropdown */}
        <div className="relative group">
          <button className="hover:text-[#F97316]">Courses</button>

          <div className="absolute left-0 mt-3 w-72 bg-white rounded-md shadow-lg py-3 border opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
            {courseList.map((course) => (
              <Link
                key={course.id}
                to={`/course/${course.slug}`}    // ✅ FIXED SLUG ROUTE
                className="block px-4 py-2 text-sm hover:bg-gray-100 transition font-medium"
              >
                {course.title}
              </Link>
            ))}
          </div>
        </div>

        <Link to="/contact" className="hover:text-[#F97316]">Contact</Link>
      </div>

      {/* Right Side (Auth) */}
      {login ? (
        <div className="hidden sm:flex items-center justify-end gap-3 pr-6 relative">
          <div
            onClick={toggleDropdown}
            className="w-10 h-10 rounded-full bg-[#FF6A00] text-white flex items-center justify-center text-lg cursor-pointer hover:scale-105 transition"
          >
            {(userName?.charAt(0) || "U").toUpperCase()}
          </div>

          {showDropdown && (
            <div className="absolute right-0 top-12 w-44 bg-white rounded-md shadow-lg py-2 z-50">
              <div className="px-4 py-2 text-sm font-semibold border-b">
                {userName || "User"}
              </div>

              <Link
                to={getProfileRoute()}
                onClick={closeDropdown}
                className="block px-4 py-2 text-sm hover:bg-gray-100"
              >
                Dashboard
              </Link>

              <button
                onClick={() => {
                  closeDropdown();
                  setShowConfirm(true);
                }}
                className="w-full text-left px-4 py-2 text-sm hover:bg-gray-100"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="hidden md:flex gap-3 pr-10 text-sm">
          <Link
            to="/login"
            className="px-4 py-2 rounded-3xl border border-[#F97316] text-[#F97316] hover:bg-[#F97316] hover:text-white transition"
          >
            Login
          </Link>
          <Link
            to="/login"
            className="px-4 py-2 rounded-3xl bg-[#F97316] text-white hover:bg-orange-600 transition"
          >
            Sign Up
          </Link>
        </div>
      )}

      {/* Logout Modal */}
      {showConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white p-6 rounded-xl shadow-lg w-96 flex flex-col items-center">
            <h2 className="text-lg font-semibold mb-4">Are you sure you want to logout?</h2>
            <div className="flex gap-5">
              <button
                onClick={() => setShowConfirm(false)}
                className="px-4 py-2 rounded-lg bg-gray-200 hover:bg-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded-lg bg-[#F97316] text-white hover:bg-orange-600"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Mobile Menu */}
      <div className="lg:hidden flex pr-4">
        <svg
          onClick={toggleMenu}
          className="w-8 h-8 cursor-pointer"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
        </svg>

        {isOpen && (
          <div className="fixed top-0 right-0 w-full md:w-72 bg-white h-full z-50 shadow-lg">
            <div className="flex justify-end p-4">
              <svg
                onClick={toggleMenu}
                className="w-6 h-6 cursor-pointer"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>

            <div className="flex flex-col px-6 space-y-4 text-lg">

              <Link to="/" onClick={toggleMenu}>Home</Link>
              <Link to="/about" onClick={toggleMenu}>About</Link>

              <span className="font-semibold">Courses</span>
              {courseList.map((c) => (
                <Link
                  key={c.id}
                  to={`/course/${c.slug}`}   // ✅ Mobile also uses slug
                  onClick={toggleMenu}
                  className="ml-4 text-sm text-gray-600"
                >
                  {c.title}
                </Link>
              ))}

              <Link to="/contact" onClick={toggleMenu}>Contact</Link>

              {!login ? (
                <Link to="/login" onClick={toggleMenu}>Login</Link>
              ) : (
                <>
                  <Link to="/student" onClick={toggleMenu}>Dashboard</Link>
                  <button
                    onClick={() => {
                      toggleMenu();
                      setShowConfirm(true);
                    }}
                  >
                    Logout
                  </button>
                </>
              )}

            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Header;
