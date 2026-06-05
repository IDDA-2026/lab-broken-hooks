"use client";

import { useEffect, useState } from "react";
import { getPostsByUser } from "../lib/api";
import styles from "./UserDetail.module.css";

export default function UserDetail({ userId }) {
  const [result, setResult] = useState({
    userId: null,
    posts: [],
    error: null,
  });

  useEffect(() => {
    if (userId == null) {
      return;
    }
    let ignore = false;
    getPostsByUser(userId)
      .then((data) => {
        if (!ignore) {
          setResult({ userId, posts: data, error: null });
        }
      })
      .catch((err) => {
        if (!ignore) {
          setResult({ userId, posts: [], error: err.message });
        }
      });

    return () => {
      ignore = true;
    };
  }, [userId]);

  if (userId == null) {
    return <p className={styles.placeholder}>Select a user to see their posts.</p>;
  }

  const loading = result.userId !== userId;

  if (loading) {
    return (
      <div className={styles.panel}>
        <h2 className={styles.title}>Posts</h2>
        <div className={styles.skeletonList} aria-label="Loading posts">
          <div className={styles.skeletonPost} />
          <div className={styles.skeletonPost} />
          <div className={styles.skeletonPost} />
        </div>
      </div>
    );
  }

  if (result.error) {
    return <p className={styles.placeholder}>Could not load posts: {result.error}</p>;
  }

  return (
    <div className={styles.panel}>
      <h2 className={styles.title}>Posts</h2>
      <ul className={styles.posts}>
        {result.posts.map((post) => (
          <li key={post.id} className={styles.post}>
            <h3 className={styles.postTitle}>{post.title}</h3>
            <p className={styles.postBody}>{post.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
