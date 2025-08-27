import axios from "axios";
import React, { useEffect, useState } from "react";
import "./Users.scss";
const Users = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    axios
      .get("https://jsonbek.uz/api/users?style=comedy")
      .then((res) => setData(res.data))
      .catch((err) => setError(err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <section id="users" className="users">
      <div className="container">
        {error && <div style={{ color: "red" }}>{error?.message}</div>}
        {loading && <div>Loading .....</div>}
        <h1 className="title">Users</h1>
        <div className="users-wrapper">
          {data?.map((item) => (
            <div className="users-card" key={item.id}>
              <h2 className="users-card__name">{item.name}</h2>
              <p className="users-card__username">@{item.username}</p>
              <p className="users-card__bio">{item.bio}</p>
              <ul className="users-card__info">
                <li>{item.email}</li>
                <li>{item.phone}</li>
                <li>{item.website}</li>
              </ul>
              <div className="users-card__hobbies">
                {item.hobbies?.map((hob, i) => (
                  <span key={i} className="users-card__tag">
                    {hob}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Users;
