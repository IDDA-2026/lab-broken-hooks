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
  const [searchQuery, setSearchQuery] = useState("");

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
    setUsers(users.map((user) => {
      if (user.id === userId) {
        return { ...user, favorite: !user.favorite };
      }
      return user;
    }));
  }

  if (loading) {
    return <p className={styles.status}>Loading users...</p>;
  }

  if (error) {
    return <p className={styles.error}>Something went wrong: {error}</p>;
  }

  const favoritesCount = users.filter((u) => u.favorite).length;

  const filteredAndSortedUsers = users
    .filter((user) => user.name.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (a.favorite === b.favorite) return 0;
      return a.favorite ? -1 : 1;
    });

  return (
    <div className={styles.layout}>
      <section className={styles.listContainer}>
        <div className={styles.toolbar}>
          <input
            type="text"
            placeholder="Search users by name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className={styles.searchInput}
          />
          <span className={styles.favoritesCount}>
            {favoritesCount} {favoritesCount === 1 ? 'favorite' : 'favorites'}
          </span>
        </div>
        <div className={styles.list}>
          {filteredAndSortedUsers.map((user) => (
            <UserCard
              key={user.id}
              user={user}
              isSelected={user.id === selectedUserId}
              onSelect={handleSelect}
              onToggleFavorite={handleToggleFavorite}
            />
          ))}
        </div>
      </section>
      <section className={styles.detail}>
        <UserDetail userId={selectedUserId} />
      </section>
    </div>
  );
}
