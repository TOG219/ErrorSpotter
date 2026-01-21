const users = [
  {
    UserID: 1,
    Username: "Snake",
    Email: "Snake@gmail.com",
    Password: "1234",
    ProfilePicture: null,
    //AccountLevel: 23, Calculate by using TotalExperience, TotalExperience 2386 = Level 23, TotalExperience to also be used to show the level "bar"
    TotalExpiriance: 2386,
    LifeTimePoints: 800,
    CurrentPoints: 500,
    //CurrentRank: "Gold 1", Rank to be stored as a value than String
    //HighestRank: "Platinum 2", Ranks to be calculated using LifeTimePoints and CurrentPoints
    IsOnStreak: true,
    CurrentStreak: 2,
    LongestStreak: 10,
  },
];

export default users;
