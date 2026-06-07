"use client";

import { useEffect, useState } from "react";
import { getPostsByUser } from "../lib/api";
import styles from "./UserDetail.module.css";

export default function UserDetail({ userId }) {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (userId == null) {
      return;
    }

    const controller = new AbortController();

    const timeoutId = setTimeout(() => {
      setLoading(true);

      getPostsByUser(userId, { signal: controller.signal })
        .then((data) => {
          setPosts(data);
          setLoading(false);
        })
        .catch((err) => {
          if (err.name !== "AbortError") {
            setLoading(false);
          }
        });
    }, 0);

    return () => {
      clearTimeout(timeoutId);
      controller.abort();
    };
  }, [userId]);

  if (userId == null) {
    return <p className={styles.placeholder}>Select a user to see their posts.</p>;
  }

  if (loading) {
    return (
      <div className={styles.panel} aria-busy="true" aria-label="Loading posts">
        <div className={`${styles.skeleton} ${styles.skeletonHeading}`} />
        <ul className={styles.posts}>
          {[0, 1, 2].map((item) => (
            <li key={item} className={styles.skeletonPost}>
              <div className={`${styles.skeleton} ${styles.skeletonTitle}`} />
              <div className={`${styles.skeleton} ${styles.skeletonLine}`} />
              <div className={`${styles.skeleton} ${styles.skeletonLine}`} />
              <div className={`${styles.skeleton} ${styles.skeletonLineShort}`} />
            </li>
          ))}
        </ul>
      </div>
    );
  }

  return (
    <div className={styles.panel}>
      <h2 className={styles.title}>Posts</h2>
      <ul className={styles.posts}>
        {posts.map((post) => (
          <li key={post.id} className={styles.post}>
            <h3 className={styles.postTitle}>{post.title}</h3>
            <p className={styles.postBody}>{post.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
