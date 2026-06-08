"use client";

import { useEffect, useState } from "react";
import { getUsers } from "../lib/api";
import UserCard from "./UserCard";
import UserDetail from "./UserDetail";
import styles from "./UsersExplorer.module.css";

export default function UsersExplorer() {
  const [users, setUsers] = useState([]);
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    setLoading(true);
    getUsers()
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  function handleSelect(userId) {
    setSelectedUserId(userId);
  }

  function handleToggleFavorite(userId) {
    setUsers((prevUsers) =>
      prevUsers.map((user) =>
        user.id === userId ? { ...user, favorite: !user.favorite } : user,
      ),
    );
  }

  const favoriteCount = users.filter((u) => u.favorite).length;
  const processedUsers = users
    .filter((user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()),
    )
    .sort((a, b) => (b.favorite ? 1 : 0) - (a.favorite ? 1 : 0));
  if (loading) {
    return <p className={styles.status}>Loading users...</p>;
  }

  if (error) {
    return <p className={styles.error}>Something went wrong: {error}</p>;
  }

  return (
    <div className={styles.layout}>
      <section className={styles.list}>
        <div
          style={{
            marginBottom: "20px",
            display: "flex",
            gap: "15px",
            alignItems: "center",
          }}
        >
          <input
            type="text"
            placeholder="Search users by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              padding: "10px 14px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              flex: 1,
              fontSize: "14px",
            }}
          />
          <span
            style={{
              fontWeight: "bold",
              background: "#ffd700",
              color: "#333",
              padding: "8px 14px",
              borderRadius: "20px",
              fontSize: "14px",
            }}
          >
            ⭐ Favorites: {favoriteCount}
          </span>
        </div>

        {processedUsers.map((user) => (
          <UserCard
            key={user.id}
            user={user}
            isSelected={user.id === selectedUserId}
            onSelect={handleSelect}
            onToggleFavorite={handleToggleFavorite}
          />
        ))}
      </section>
      <section className={styles.detail}>
        <UserDetail userId={selectedUserId} />
      </section>
    </div>
  );
}
