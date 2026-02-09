const challenge = [
  {
    ChallengeID: 1,
    Code: `public class Main {
    public static void main(@string[]@ args) {
        System.out.println("Easy 1");
    }
}`,
    Difficulty: "Easy",
  },
  {
    ChallengeID: 2,
    Code: `public class Main {
    public static void main(String[] args) {
        System.out.@print@("Easy 2");
    }
}`,
    Difficulty: "Easy",
  },
  {
    ChallengeID: 3,
    Code: `public class Main {
    public static void main(String[] args) {
        System.out.@printline@("Medium 1");
    }
}`,
    Difficulty: "Medium",
  },
  {
    ChallengeID: 4,
    Code: `public class Main {
    public static void main(String[] @arguments@) {
        System.out.println("Medium 2");
    }
}`,
    Difficulty: "Medium",
  },
  {
    ChallengeID: 5,
    Code: `public class Main {
    public static void main(String[] args) {
        @Systems@.out.println("Hard 1");
    }
}`,
    Difficulty: "Hard",
  },
  {
    ChallengeID: 6,
    Code: `public class Main {
    public static void main(String[] args) {
        System.@in@.println("Hard 2");
    }
}`,
    Difficulty: "Hard",
  },
];

export default challenge;
