const challenge = [
  {
    ChallengeID: 1,
    Code: `public class Main {
    public static void main(@string[]@ args) {
        System.out.println("Easy 1");
    }
}`,
    Difficulty: "Easy",

    Hint: `One of the data types is written in lowercase.`,
  },
  {
    ChallengeID: 2,
    Code: `public class Main {
    public static void main(String[] args) {
        System.out.@print@("Easy 2");
    }
}`,
    Difficulty: "Easy",

    Hint: `The method used to print the string is incorrect.`,
  },
  {
    ChallengeID: 3,
    Code: `public class Main {
    public static void main(String[] args) {
        System.out.@printline@("Medium 1");
    }
}`,
    Difficulty: "Medium",

    Hint: `The method used to print the string is incorrect.`,
  },
  {
    ChallengeID: 4,
    Code: `public class Main {
    public static void main(String[] @arguments@) {
        System.out.println("Medium 2");
    }
}`,
    Difficulty: "Medium",

    Hint: `The parameter name is incorrect. It should be "args".`,
  },
  {
    ChallengeID: 5,
    Code: `public class Main {
    public static void main(String[] args) {
        @Systems@.out.println("Hard 1");
    }
}`,
    Difficulty: "Hard",

    Hint: `The class name is incorrect.`,
  },
  {
    ChallengeID: 6,
    Code: `public class Main {
    public static void main(String[] args) {
        System.@in@.println("Hard 2");
    }
}`,
    Difficulty: "Hard",

    Hint: `The class name is incorrect.`,
  },
];

export default challenge;
