import { useRouter } from "expo-router";
import { useEffect } from "react";
import { StyleSheet, Text, View } from "react-native";
import { isLoggedIn } from "../utils/auth";

export default function Splash() {
  const router = useRouter();

  useEffect(() => {
    const checkAuth = async () => {
      const logged = await isLoggedIn();

      setTimeout(() => {
        if (logged) {
          router.replace("/(drawer)/(tab)");
        } else {
          router.replace("/login");
        }
      }, 1500);
    };

    checkAuth();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>⚖️</Text>
      <Text style={styles.title}>Disha Law</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    justifyContent: "center",
    alignItems: "center",
  },
  logo: { fontSize: 60 },
  title: { color: "#fff", fontSize: 24, fontWeight: "bold" },
});
