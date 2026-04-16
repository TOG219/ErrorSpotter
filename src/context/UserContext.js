import React, { createContext, useContext, useState, useEffect, useMemo } from "react";
import { supabase } from "../../utils/supabase";

const UserContext = createContext(null);

export const UserProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState([]); // For leaderboard
  
  useEffect(() => {
    // Check active session
    supabase.auth.getSession().then(({ data: { session } }) => {
      fetchUser(session);
    });

    // Listen to auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      fetchUser(session);
    });

    // Fetch users for leaderboard
    fetchLeaderboard();

    return () => subscription.unsubscribe();
  }, []);

  const fetchUser = async (session) => {
    if (!session?.user) {
      setCurrentUser(null);
      return;
    }
    const { data } = await supabase
      .from("users")
      .select("*")
      .eq("UserID", session.user.id)
      .single();
    
    setCurrentUser(data || null);
  };

  const fetchLeaderboard = async () => {
    const { data } = await supabase
      .from("users")
      .select("*")
      .order("CurrentPoints", { ascending: false })
      .limit(50);
    setUsers(data || []);
  };

  const addPointsToCurrentUser = async (points) => {
    if (!currentUser) return;
    const newPoints = (currentUser.CurrentPoints || 0) + points;
    const newExp = (currentUser.TotalExperience || 0) + points;
    
    // Optimistic UI update
    setCurrentUser(prev => ({ 
      ...prev, 
      CurrentPoints: newPoints, 
      TotalExperience: newExp 
    }));

    // DB update
    await supabase.from("users")
      .update({ CurrentPoints: newPoints, TotalExperience: newExp })
      .eq("UserID", currentUser.UserID);
      
    // Refresh leaderboard optionally
    fetchLeaderboard();
  };

  const setManualUser = (partial) => {
    if (!currentUser) return;
    setCurrentUser(prev => ({ ...prev, ...partial }));
  };

  const value = useMemo(
    () => ({
      users,
      currentUser,
      addPointsToCurrentUser,
      setCurrentUser: setManualUser,
      setUsers,
    }),
    [users, currentUser],
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

export const useUser = () => {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUser must be used within a UserProvider");
  return ctx;
};

export default UserContext;
