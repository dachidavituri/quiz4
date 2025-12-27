import { Link } from "react-router-dom";

export default function Home() {
  return (
    <section className="max-w-5xl mx-auto py-16 px-6 flex flex-col items-center gap-6">
      <img
        src="https://images.unsplash.com/photo-1503264116251-35a269479413"
        alt="hero"
        className="w-80 rounded-2xl shadow-lg"
      />

      <h1 className="text-3xl font-bold text-gray-900">
        Welcome to My React Project
      </h1>

      <p className="text-gray-600 text-center max-w-md">
        This is a simple demo application built with React & TailwindCSS.
      </p>

      <Link to="/users">
        <button className="px-6 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-500 transition cursor-pointer">
          View Users
        </button>
      </Link>
    </section>
  );
}
