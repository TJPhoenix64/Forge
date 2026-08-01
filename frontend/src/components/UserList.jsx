import { useState } from "react";


function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [user, setUser] = useState("");
  const [uname, setUName] = useState("");
  const [uage, setUAge] = useState("");



  const fetchUsers = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch("http://localhost:8080/api/users");
      if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
      }
      const data = await response.json();
      setUsers(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const getUser = async (id) =>{
    try {
      const response = await fetch(`http://localhost:8080/api/users/${id}`, {
        method: "GET",
      });
      if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
      }
      const data = await response.json();
      setUser(data)
      setUAge(data.age)
      setUName(data.name)
    }
    catch (err) {
      setError(err.message);
    }

  }

  const deleteUser = async (id) => {
    try {
      const response = await fetch(`http://localhost:8080/api/users/${id}`, {
        method: "DELETE",
      });
      if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
      }
      setUsers((prevUsers) => prevUsers.filter((user) => user.id !== id));
    } catch (err) {
      setError(err.message);
    }
  };


  const editUser = async (id, name, age) => {
      try{
        const response = await fetch(`http://localhost:8080/api/users/${id}`, {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ name: name, age: Number(age) }),
        });
        if (!response.ok) {
          throw new Error(`Request failed: ${response.status}`);
        }

        const newUser = await response.json();

        setUsers((prevUsers) =>
          prevUsers.map((user) => (user.id === id ? newUser : user))
        );

      } catch(err){
        setError(err.message);
      }
  }
  

  const addUser = async (name, age) => {
    try {
      const response = await fetch("http://localhost:8080/api/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name: name, age: Number(age) }),
      });
      if (!response.ok) {
        throw new Error(`Request failed: ${response.status}`);
      }
      const newUser = await response.json();
      setUsers((prevUsers) => [...prevUsers, newUser]);

    } catch (err) {
      setError(err.message);
    }
  };



  return (
    <div>
      <input
        type="text"
        placeholder="name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input 
        type="number" 
        id="ageInput" 
        min="0" 
        max="130" 
        value={age} 
        onChange={(e) => setAge(e.target.value)}
      />
      <button onClick={() => addUser(name, age)}>add user</button>
      <button onClick={fetchUsers} disabled={loading}>
        {loading ? "Loading..." : "Get users"}
      </button>

      
      <input 
        type="text" 
        value={uname} 
        id="nameChange"
        onChange={(e) => setUName(e.target.value)}
      />
      <input 
        type="number" 
        id="ageChange" 
        min="0" 
        max="130" 
        value={uage}
        onChange={(e) => setUAge(e.target.value)}
      />

      <button onClick={() => editUser(user.id, uname, uage)}>save change</button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <ul>
        {users.map((user) => (
          <li key={user.id}>
            {user.name} — age {user.age} 
            <button onClick={() => deleteUser(user.id)}>delete</button>
            <button onClick={() => getUser(user.id)}>edit</button>
          </li>

        ))}
      </ul>
    </div>
  );
}

export default UserList;