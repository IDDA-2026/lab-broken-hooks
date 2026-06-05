"use client";

import { useEffect, useState } from "react";
import { getUsers } from "../lib/api";
import UserCard from "./UserCard";
import UserDetail from "./UserDetail";
import styles from "./UsersExplorer.module.css";

export default function UsersExplorer() {
  const [users, setUsers] = useState([]);
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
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
    setUsers((currentUsers) =>
      currentUsers.map((user) =>
        user.id === userId ? { ...user, favorite: !user.favorite } : user
      )
    );
  }

  const favoriteCount = users.filter((user) => user.favorite).length;
  const visibleUsers = users
    .filter((user) =>
      user.name.toLowerCase().includes(searchTerm.trim().toLowerCase())
    )
    .sort((a, b) => Number(b.favorite) - Number(a.favorite));

  if (loading) {
    return <p className={styles.status}>Loading users...</p>;
  }

  if (error) {
    return <p className={styles.error}>Something went wrong: {error}</p>;
  }

  return (
    <div className={styles.layout}>
      <section className={styles.list}>
        <div className={styles.toolbar}>
          <label className={styles.searchLabel} htmlFor="user-search">
            Search users
          </label>
          <input
            id="user-search"
            className={styles.search}
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search by name"
          />
          <p className={styles.count}>
            {favoriteCount} favorite{favoriteCount === 1 ? "" : "s"}
          </p>
        </div>
        {visibleUsers.map((user) => (
          <UserCard
            key={user.id}
            user={user}
            isSelected={user.id === selectedUserId}
            onSelect={handleSelect}
            onToggleFavorite={handleToggleFavorite}
          />
        ))}
        {visibleUsers.length === 0 && (
          <p className={styles.status}>No users match your search.</p>
        )}
      </section>
      <section className={styles.detail}>
        <UserDetail userId={selectedUserId} />
      </section>
    </div>
  );
}
