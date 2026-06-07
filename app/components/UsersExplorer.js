"use client";

import { useEffect, useMemo, useState } from "react";
import { getUsers } from "../lib/api";
import UserCard from "./UserCard";
import UserDetail from "./UserDetail";
import styles from "./UsersExplorer.module.css";

export default function UsersExplorer() {
  const [users, setUsers] = useState([]);
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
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

  const favoriteCount = useMemo(
    () => users.filter((user) => user.favorite).length,
    [users]
  );

  const displayUsers = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return users
      .filter((user) => user.name.toLowerCase().includes(query))
      .sort((a, b) => Number(Boolean(b.favorite)) - Number(Boolean(a.favorite)));
  }, [users, searchQuery]);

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
          <input
            type="search"
            className={styles.search}
            value={searchQuery}
            onChange={(event) => setSearchQuery(event.target.value)}
            placeholder="Search users by name..."
            aria-label="Search users by name"
          />
          <p className={styles.favoriteCount}>
            {favoriteCount} favorite{favoriteCount === 1 ? "" : "s"} selected
          </p>
        </div>
        {displayUsers.length === 0 ? (
          <p className={styles.empty}>No users match your search.</p>
        ) : (
          displayUsers.map((user) => (
            <UserCard
              key={user.id}
              user={user}
              isSelected={user.id === selectedUserId}
              onSelect={handleSelect}
              onToggleFavorite={handleToggleFavorite}
            />
          ))
        )}
      </section>
      <section className={styles.detail}>
        <UserDetail userId={selectedUserId} />
      </section>
    </div>
  );
}
