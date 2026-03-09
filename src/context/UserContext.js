import React, { createContext, useContext, useState, useMemo } from "react";
import initialUsers from "../data/users";

const UserContext = createContext(null);

export const UserProvider = ({ children }) => {
  // Keep users in state so changes re-render consumers
  const [users, setUsers] = useState(() => {
    // clone to avoid mutating the source file object across reloads
    return (initialUsers || []).map((u) => ({ ...u }));
  });

  const currentUser = users && users.length ? users[0] : null;

  const addPointsToCurrentUser = (points) => {
    if (!currentUser) return;
    setUsers((prev) => {
      const next = prev.map((u, i) => {
        if (i !== 0) return u;
        return {
          ...u,
          CurrentPoints: (u.CurrentPoints || 0) + points,
          TotalExperience: (u.TotalExperience || 0) + points,
        };
      });
      return next;
    });
  };

  const setCurrentUser = (partial) => {
    if (!currentUser) return;
    setUsers((prev) => {
      return prev.map((u, i) => (i === 0 ? { ...u, ...partial } : u));
    });
  };

  const value = useMemo(
    () => ({
      users,
      currentUser,
      addPointsToCurrentUser,
      setCurrentUser,
      setUsers,
    }),
    [users],
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

export const useUser = () => {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUser must be used within a UserProvider");
  return ctx;
};

export default UserContext;
