import { useEffect, useState } from "react";
import { userService } from "../../services/userService";

export default function UserList() {
  const [users, setUsers] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    userService
      .getAllUsers()
      .then((data) => setUsers(data.data))
      .catch((err) => setError(err.message));
  }, []);

  if (error) return <p>Error: {error}</p>;
  if (!users.length) return <p>Cargando usuarios...</p>;

  return (
    <ul>
      {users.map((user) => (
        <li key={user.id}>
          {user.first_name} {user.last_name} ({user.email})
        </li>
      ))}
    </ul>
  );
}
