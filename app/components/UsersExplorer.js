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
    setUsers(
      users.map((user) => {
        if (user.id === userId) {
          return { ...user, favorite: !user.favorite };
        }
        return user;
      })
    );
  }

  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const favoriteCount = users.filter((user) => user.favorite).length;

  if (loading) {
    return <p className={styles.status}>Loading users...</p>;
  }

  if (error) {
    return <p className={styles.error}>Something went wrong: {error}</p>;
  }

  return (
    <div className={styles.container}>
      <div className={styles.metaRow}>
        <input
          type="text"
          placeholder="Search team members by name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className={styles.searchInput}
        />
        <div className={styles.badge}>
          Favorites: <strong>{favoriteCount}</strong>
        </div>
      </div>

      <div className={styles.layout}>
        <section className={styles.list}>
          {filteredUsers.map((user) => (
            <UserCard
              key={user.id}
              user={user}
              isSelected={user.id === selectedUserId}
              onSelect={handleSelect}
              onToggleFavorite={handleToggleFavorite}
            />
          ))}
          {filteredUsers.length === 0 && (
            <p className={styles.noResults}>No team members found.</p>
          )}
        </section>
        <section className={styles.detail}>
          <UserDetail userId={selectedUserId} />
        </section>
      </div>
    </div>
  );
}