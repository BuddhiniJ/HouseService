import { useEffect, useState } from "react";
import axios from "../../api/axios";

const Profile = () => {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      const { data } = await axios.get("/users/me");
      setName(data.name);
      setLoading(false);
    };
    fetchProfile();
  }, []);

  const submitHandler = async (e) => {
    e.preventDefault();
    await axios.put("/users/me", { name, password });
    setMessage("Profile updated successfully");
    setPassword("");
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div style={{ maxWidth: "400px", margin: "40px auto" }}>
      <h2>My Profile</h2>

      {message && <p style={{ color: "green" }}>{message}</p>}

      <form onSubmit={submitHandler}>
        <div>
          <label>Name</label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div>
          <label>New Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Leave blank to keep same"
          />
        </div>

        <button type="submit">Update</button>
      </form>
    </div>
  );
};

export default Profile;
