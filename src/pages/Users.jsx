import { useEffect, useState } from "react";
const Users = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((r) => r.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p className="p-6 text-lg">Loading... </p>;
  }
  return (
    <section className="max-w-5xl mx-auto py-10 px-6">
      <h2 className="text-2xl font-semibold mb-6">Users List</h2>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {users.map((user) => (
          <div
            key={user.id}
            className="border rounded-xl p-5 bg-white shadow-sm hover:shadow-md transition"
          >
            <h3 className="text-lg font-bold">{user.name}</h3>

            <p className="text-gray-700">
              <span className="font-semibold">Username:</span> {user.username}
            </p>

            <p className="text-gray-700">
              <span className="font-semibold">Email:</span> {user.email}
            </p>

            <p className="text-gray-700">
              <span className="font-semibold">City:</span> {user.address.city}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};
export default Users;
