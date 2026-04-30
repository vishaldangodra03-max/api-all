import { useEffect, useState } from "react";
import { db } from "./firebase";

import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  doc,
  updateDoc,
} from "firebase/firestore";
 
function App() {
  const [name, setName] = useState("");
  const [editId, setEditId] = useState(null);
  const [users, setUsers] = useState([]);
 
  const userCollection = collection(db, "users");
 
  // GET USERS
  const fetchUsers = async () => {
    const data = await getDocs(userCollection);
    setUsers(data.docs.map(doc => ({ ...doc.data(), id: doc.id })));
  };

  useEffect(() => {
    fetchUsers(); 
  }, []);

  // ADD USER
  const addUser = async () => {
    if (!name) return;

    await addDoc(userCollection, { name });
    setName("");
    fetchUsers();
  };

  // DELETE USER
  const deleteUser = async (id) => {
    const userDoc = doc(db, "users", id);
    await deleteDoc(userDoc);
    fetchUsers();
  };

  // EDIT USER
  const editUser = (user) => {
    setName(user.name);
    setEditId(user.id);
  };

  // UPDATE USER
  const updateUser = async () => {
    const userDoc = doc(db, "users", editId);
    await updateDoc(userDoc, { name });

    setEditId(null);
    setName("");
    fetchUsers();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 to-indigo-200 flex items-center justify-center p-4">
      
      <div className="bg-white w-full max-w-3xl rounded-3xl shadow-2xl p-6">
        
        <h2 className="text-3xl font-bold text-center text-indigo-600 mb-6">
          Firebase User CRUD
        </h2>

        {/* Input */}
        <div className="flex gap-3 mb-6">
          <input
            className="flex-1 border p-3 rounded-xl focus:ring-2 focus:ring-indigo-400"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter name..."
          />

          {editId ? (
            <button
              onClick={updateUser}
              className="bg-yellow-400 hover:bg-yellow-500 text-white px-5 rounded-xl"
            >
              Update
            </button>
          ) : (
            <button
              onClick={addUser}
              className="bg-indigo-500 hover:bg-indigo-600 text-white px-5 rounded-xl"
            >
              Add
            </button>
          )}
        </div>

        {/* Table */}
        <table className="w-full border rounded-xl overflow-hidden">
          <thead>
            <tr className="bg-indigo-500 text-white">
              <th className="p-3">ID</th>
              <th className="p-3">Name</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr key={user.id} className="text-center border-t">
                <td className="p-2 text-sm">{user.id}</td>
                <td className="p-2">{user.name}</td>
                <td className="p-2 space-x-2">
                  <button
                    onClick={() => editUser(user)}
                    className="bg-green-500 text-white px-2 py-1 rounded"
                  >
                    Edit
                  </button>

                  <button
                    onClick={() => deleteUser(user.id)}
                    className="bg-red-500 text-white px-2 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </div>
  );
}

export default App;