import { Link } from "react-router-dom";
const Header = () => {
  return (
    <header className="bg-gray-900 text-white">
      <nav className="max-w-5xl mx-auto flex items-center justify-between py-4 px-6">
        <h1 className="text-xl font-semibold">My React App</h1>

        <div className="flex gap-6">
          <Link to="/" className="hover:text-blue-400">Home</Link>
          <Link to="/users" className="hover:text-blue-400">Users</Link>
        </div>
      </nav>
    </header>
  );
};
export default Header;
