import React, { createContext, useContext, useState, useEffect, useMemo } from "react";
import { supabase } from "../../utils/supabase";

const UserContext = createContext(null);

export const UserProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [users, setUsers] = useState([]); // For leaderboard
  const [authLoading, setAuthLoading] = useState(true);
  
  useEffect(() => {
    // Check active session
    supabase.auth.getSession().then(({ data: { session } }) => {
      fetchUser(session);
    });

    // Listen to auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      // Defer Supabase calls out of the auth callback to avoid potential native deadlocks.
      setTimeout(() => {
        fetchUser(session);
      }, 0);
    });

    // Fetch users for leaderboard
    fetchLeaderboard();

    return () => subscription.unsubscribe();
  }, []);

  const fetchUser = async (sessionParam) => {
    try {
      // If no explicit session is passed (like during a manual refresh), try grabbing current session
      let activeSession = sessionParam;
      if (!activeSession) {
        const { data } = await supabase.auth.getSession();
        activeSession = data?.session;
      }

      if (!activeSession?.user) {
        setCurrentUser(null);
        return;
      }

      const { data, error } = await supabase
        .from("users")
        .select("*")
        .eq("UserID", activeSession.user.id)
        .single();
      
      // PGRST116 means no matching row; fresh signups are handled by fallback row creation below.
      if (error && error.code !== "PGRST116") {
        console.error(
          `Failed loading user profile (${error.code || "unknown"}):`,
          error.message
        );
      }
      
      if (data) {
        // Lazy evaluation: If the user hasn't played today, the database trigger hasn't fired yet to reset the streak.
        // We will override it to 0 dynamically in the UI so it doesn't show a false 5-day streak!
        if (data.OnStreakEnd && new Date() > new Date(data.OnStreakEnd)) {
          data.CurrentStreak = 0;
          data.IsOnStreak = false;
        }
        setCurrentUser(data);
      } else {
        // The user is authenticated, but they don't have a record in `public.users` yet.
        // Let's create a default skeleton profile for them so the app doesn't crash or loop.
        const fallbackUser = {
          UserID: activeSession.user.id,
          Email: activeSession.user.email,
          Username: activeSession.user.email?.split("@")[0] || "Player",
          CurrentPoints: 0,
          TotalExperience: 0,
          IsOnStreak: false,
          CurrentStreak: 0,
          LongestStreak: 0,
        };

        // Try inserting into the database automatically
        const { data: insertedData, error: insertError } = await supabase
          .from("users")
          .insert([fallbackUser])
          .select()
          .single();
          
        if (!insertError && insertedData) {
          setCurrentUser(insertedData);
        } else {
          console.error("Failed to auto-create profile row:", insertError?.message);
          // Set the fallback user in memory regardless, so the loop is broken and they can use the app!
          setCurrentUser(fallbackUser);
        }
      }
    } catch (error) {
      console.error("Failed to fetch user session/profile:", error?.message || error);
      setCurrentUser(null);
    } finally {
      setAuthLoading(false);
    }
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
    const { error: updateError } = await supabase.from("users")
      .update({ CurrentPoints: newPoints, TotalExperience: newExp })
      .eq("UserID", currentUser.UserID);
      
    if (updateError) {
      console.error("Failed executing UPDATE matching UserID on points:", updateError.message);
    }
      
    // Refresh leaderboard optionally
    fetchLeaderboard();
  };

  const setManualUser = (partial) => {
    if (!currentUser) return;
    setCurrentUser(prev => ({ ...prev, ...partial }));
  };

  /**
   * Update editable profile fields (e.g. Username) in Supabase and local state.
   * Returns an error message string on failure, or null on success.
   */
  const updateProfile = async (fields) => {
    if (!currentUser) return "No user session.";

    const editableProfileFields = ["Username", "ProfilePicture"];
    const sanitizedFields = editableProfileFields.reduce((acc, key) => {
      if (fields[key] !== undefined) {
        acc[key] = fields[key];
      }
      return acc;
    }, {});

    if (Object.keys(sanitizedFields).length === 0) {
      return null;
    }

    const { data, error } = await supabase
      .from("users")
      .update(sanitizedFields)
      .eq("UserID", currentUser.UserID)
      .select("UserID")
      .maybeSingle();
    if (error) {
      console.error("Failed to update profile:", error.message);
      return error.message;
    }
    if (!data) {
      const message =
        "Profile update failed: no matching user row was updated. The user may not exist or this profile update is not permitted.";
      console.error(message);
      return message;
    }
    // Update local state after the Supabase update succeeds
    setCurrentUser(prev => ({ ...prev, ...sanitizedFields }));
    setUsers(prev =>
      prev.map(user =>
        user.UserID === currentUser.UserID ? { ...user, ...sanitizedFields } : user
      )
    );
    return null;
  };

  const value = useMemo(
    () => ({
      users,
      currentUser,
      addPointsToCurrentUser,
      setCurrentUser: setManualUser,
      updateProfile,
      setUsers,
      refreshUser: fetchUser, // Exposed to refresh context safely from anywhere!
      authLoading,
    }),
    [users, currentUser, authLoading]
  );

  return <UserContext.Provider value={value}>{children}</UserContext.Provider>;
};

export const useUser = () => {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUser must be used within a UserProvider");
  return ctx;
};

export default UserContext;
