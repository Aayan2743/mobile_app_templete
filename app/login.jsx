import { useRouter } from "expo-router";
import {
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { setLogin } from "../utils/auth";

export default function Login() {
  const router = useRouter();

  const handleLogin = async () => {
    await setLogin();
    router.replace("/(drawer)/(tab)");
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>⚖️</Text>
        <Text style={styles.title}>Disha Law</Text>
        <Text style={styles.subtitle}>Secure Legal Management</Text>
      </View>

      {/* Form */}
      <View style={styles.card}>
        <Text style={styles.loginTitle}>Login to Continue</Text>

        <TextInput
          placeholder="Email"
          placeholderTextColor="#94a3b8"
          style={styles.input}
        />

        <TextInput
          placeholder="Password"
          placeholderTextColor="#94a3b8"
          secureTextEntry
          style={styles.input}
        />

        <TouchableOpacity style={styles.button} onPress={handleLogin}>
          <Text style={styles.buttonText}>Login</Text>
        </TouchableOpacity>

        <Text style={styles.hint}>Use: admin@gmail.com / 123456</Text>
      </View>

      {/* Footer */}
      <Text style={styles.footer}>© 2026 Disha Law</Text>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    justifyContent: "space-between",
    padding: 20,
  },

  header: {
    alignItems: "center",
    marginTop: 40,
  },

  logo: {
    fontSize: 60,
    marginBottom: 10,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#ffffff",
  },

  subtitle: {
    fontSize: 14,
    color: "#94a3b8",
    marginTop: 5,
  },

  card: {
    backgroundColor: "#1e293b",
    padding: 20,
    borderRadius: 16,
  },

  loginTitle: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 15,
  },

  input: {
    backgroundColor: "#0f172a",
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
    color: "#fff",
  },

  button: {
    backgroundColor: "#2563eb",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "600",
    fontSize: 15,
  },

  hint: {
    color: "#94a3b8",
    fontSize: 12,
    marginTop: 10,
    textAlign: "center",
  },

  footer: {
    textAlign: "center",
    color: "#64748b",
    fontSize: 12,
    marginBottom: 10,
  },
});
