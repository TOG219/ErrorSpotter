// Simple rank determination utility
export const determineRank = (points) => {
  if (points >= 2000) return "Platinum 2";
  if (points >= 1500) return "Platinum 1";
  if (points >= 1000) return "Gold 1";
  if (points >= 500) return "Silver 1";
  return "Bronze 1";
};

export default determineRank;
