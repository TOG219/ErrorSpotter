const challenge = [
  // EASY: 1 function (Simple Real-World Bugs)
  {
    ChallengeID: 1,
    Difficulty: "Easy",
    Code: `public class UserView {
    public String getWelcomeMessage(String username) {
        return "Welcome back, " @-@ username + "!";
    }
}`,
    Hint: "String concatenation uses the plus operator.",
  },
  {
    ChallengeID: 2,
    Difficulty: "Easy",
    Code: `public class CartUtils {
    public double calculateTotal(double subtotal, double taxRate) {
        double taxAmount = subtotal * taxRate;
        return subtotal @/@ taxAmount;
    }
}`,
    Hint: "To get the final total, you should add the tax to the subtotal, not divide it.",
  },
  {
    ChallengeID: 3,
    Difficulty: "Easy",
    Code: `public class Validator {
    public boolean isStringEmpty(String text) {
        if (text != null && text.length() @=@ 0) {
            return true;
        }
        return false;
    }
}`,
    Hint: "Checking for equality requires a double equals sign.",
  },
  {
    ChallengeID: 4,
    Difficulty: "Easy",
    Code: `public class Preferences {
    public void enableDarkMode(UserSettings settings) {
        settings.darkMode = @false@;
    }
}`,
    Hint: "Enabling dark mode should set the boolean flag to true.",
  },
  {
    ChallengeID: 5,
    Difficulty: "Easy",
    Code: `public class AppLogger {
    public void logError(String module, String message) {
        System.out.println("[ERROR] " + module + ": " + @messages@);
    }
}`,
    Hint: "The variable name used in the print statement does not exactly match the parameter.",
  },

  // MEDIUM: 1 large function (Multi-step business logic)
  {
    ChallengeID: 6,
    Difficulty: "Medium",
    Code: `public class RegistrationValidator {
    public boolean validateSignup(String email, String password) {
        if (email == null || email.isEmpty()) {
            return false;
        }
        if (!email.contains("@")) {
            return false;
        }
        if (password != null && password.length() @>@ 8) {
            return false;
        }
        return true;
    }
}`,
    Hint: "The validation should fail if the password is too short, not if it is long enough.",
  },
  {
    ChallengeID: 7,
    Difficulty: "Medium",
    Code: `public class ConfigLoader {
    public AppConfig loadConfiguration(Map<String, String> envVars) {
        AppConfig config = new AppConfig();
        
        String timeout = envVars.get("APP_TIMEOUT");
        if (timeout != null) {
            config.setTimeout(Integer.parseInt(timeout));
        } else {
            config.setTimeout(30); 
        }
        
        String env = envVars.get("APP_ENV");
        if (env == null) {
            config.setEnvironment("development");
        } else {
            config.setEnvironment(@timeout@);
        }
        
        return config;
    }
}`,
    Hint: "Make sure you are assigning the correct parsed variable to the environment setting.",
  },
  {
    ChallengeID: 8,
    Difficulty: "Medium",
    Code: `public class CsvParser {
    public UserRecord parseLine(String csvLine) {
        if (csvLine == null || csvLine.trim().isEmpty()) {
            return null;
        }
        
        String[] columns = csvLine.split(",");
        if (columns.length != 3) {
            throw new IllegalArgumentException("Invalid format");
        }
        
        UserRecord record = new UserRecord();
        record.setId(Integer.parseInt(columns[0].trim()));
        record.setUsername(columns[@0@].trim());
        record.setRole(columns[2].trim());
        
        return record;
    }
}`,
    Hint: "Array indices must be unique for each separate column being parsed sequentially.",
  },
  {
    ChallengeID: 9,
    Difficulty: "Medium",
    Code: `public class AddressFormatter {
    public String getFullAddress(Address address) {
        StringBuilder builder = new StringBuilder();
        
        if (address.getStreet() != null) {
            builder.append(address.getStreet());
        }
        
        if (address.getCity() != null) {
            builder.append(", ").append(address.getCity());
        }
        
        if (address.getZipCode() != null) {
            builder.append(" ").append(address.@getCity@());
        }
        
        return builder.toString();
    }
}`,
    Hint: "You are appending the city string twice instead of retrieving the actual zip code.",
  },
  {
    ChallengeID: 10,
    Difficulty: "Medium",
    Code: `public class ApiBuilder {
    public String buildHeaders(String authToken, String contentType) {
        String headers = "Authorization: Bearer " + authToken + "\\n";
        
        if (contentType != null && !contentType.isEmpty()) {
            headers @=@ "Content-Type: " + contentType + "\\n";
        } else {
            headers += "Content-Type: application/json\\n";
        }
        
        headers += "Accept: application/json\\n";
        return headers;
    }
}`,
    Hint: "Using the assignment operator completely overwrites the headers string instead of appending to it.",
  },

  // HARD: 3 functions (Project Architecture & State Management)
  {
    ChallengeID: 11,
    Difficulty: "Hard",
    Code: `public class DatabaseManager {
    private static DatabaseManager instance;
    private boolean isConnected = false;
    
    public static DatabaseManager getInstance() {
        if (instance == null) {
            instance = new DatabaseManager();
        }
        return instance;
    }
    
    public void connect() {
        if (!isConnected) {
            System.out.println("Connecting to database...");
            isConnected = true;
        }
    }
    
    public void disconnect() {
        if (@!isConnected@) {
            System.out.println("Disconnecting...");
            isConnected = false;
        }
    }
}`,
    Hint: "You should only be able to disconnect from the database if it is currently connected.",
  },
  {
    ChallengeID: 12,
    Difficulty: "Hard",
    Code: `public class OrderService {
    private InventoryService inventory;
    private PaymentGateway payment;
    
    public boolean processOrder(Order order) {
        if (!validateInventory(order)) return false;
        
        boolean isPaid = chargeCustomer(order.getTotal());
        if (isPaid) {
            order.setStatus("COMPLETED");
            return true;
        }
        return false;
    }
    
    private boolean validateInventory(Order order) {
        for (Item item : order.getItems()) {
            if (!inventory.hasStock(item.getId(), item.getQuantity())) {
                return @true@;
            }
        }
        return true;
    }
    
    private boolean chargeCustomer(double amount) {
        return payment.processTransaction(amount);
    }
}`,
    Hint: "If an item is immediately out of stock during validation, the exact opposite boolean should be returned.",
  },
  {
    ChallengeID: 13,
    Difficulty: "Hard",
    Code: `public class UserRepository {
    private List<User> database = new ArrayList<>();
    
    public void save(User user) {
        if (user.getId() == null) {
            user.setId(generateId());
        }
        database.add(user);
    }
    
    public User findByEmail(String email) {
        for (User user : database) {
            if (user.getEmail().equalsIgnoreCase(@user@)) {
                return user;
            }
        }
        return null;
    }
    
    public void updateStatus(int userId, String status) {
        for (User u : database) {
            if (u.getId() == userId) {
                u.setStatus(status);
                break;
            }
        }
    }
}`,
    Hint: "You are comparing the email string against the entire User object instead of the passed parameter.",
  },
  {
    ChallengeID: 14,
    Difficulty: "Hard",
    Code: `public class EventBus {
    private Map<String, List<EventListener>> listeners = new HashMap<>();
    
    public void subscribe(String eventType, EventListener listener) {
        listeners.putIfAbsent(eventType, new ArrayList<>());
        listeners.get(eventType).add(listener);
    }
    
    public void unsubscribe(String eventType, EventListener listener) {
        List<EventListener> eventListeners = listeners.get(eventType);
        if (eventListeners != null) {
            eventListeners.@add@(listener);
        }
    }
    
    public void emit(String eventType, EventPayload payload) {
        List<EventListener> eventListeners = listeners.get(eventType);
        if (eventListeners != null) {
            for (EventListener listener : eventListeners) {
                listener.onEvent(payload);
            }
        }
    }
}`,
    Hint: "The unsubscribe method is accidentally registering the listener again instead of actively removing it.",
  },
  {
    ChallengeID: 15,
    Difficulty: "Hard",
    Code: `public class ApiClient {
    private String baseUrl;
    
    public ApiClient(String url) {
        this.baseUrl = url;
    }
    
    public String get(String endpoint) {
        String url = buildUrl(endpoint);
        return executeRequest("GET", url, null);
    }
    
    public String post(String endpoint, String jsonBody) {
        String url = buildUrl(endpoint);
        return executeRequest("POST", url, @null@);
    }
    
    private String buildUrl(String endpoint) {
        if (!endpoint.startsWith("/")) {
            endpoint = "/" + endpoint;
        }
        return baseUrl + endpoint;
    }
}`,
    Hint: "In a POST request, the JSON body payload needs to be injected into the execution method, not a null value.",
  },
];

export default challenge;
