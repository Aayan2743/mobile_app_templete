import { DrawerContentScrollView, DrawerItem } from "@react-navigation/drawer";
import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";

import { logout } from "../utils/auth";
export default function CustomDrawer(props) {
  const router = useRouter();

  return (
    <DrawerContentScrollView
      {...props}
      contentContainerStyle={styles.container} // ✅ FIXED
    >
      <Text style={styles.title}>⚖️ Disha Law</Text>

      <View style={styles.menu}>
        <DrawerItem
          label="Home"
          labelStyle={styles.label}
          inactiveTintColor="#cbd5f5"
          onPress={() => router.push("/(drawer)/(tab)")}
        />

        <DrawerItem
          label="Profile"
          labelStyle={styles.label}
          inactiveTintColor="#cbd5f5"
          onPress={() => router.push("/(drawer)/(tab)/profile")}
        />

        <DrawerItem
          label="Contact"
          labelStyle={styles.label}
          inactiveTintColor="#cbd5f5"
          onPress={() => router.push("/(drawer)/(tab)/contact")}
        />

        <DrawerItem
          label="About"
          labelStyle={styles.label}
          inactiveTintColor="#cbd5f5"
          onPress={() => router.push("/(drawer)/about")}
        />
      </View>

      <TouchableOpacity
        style={styles.logout}
        onPress={async () => {
          await logout();
          router.replace("/login");
        }}
      >
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>
    </DrawerContentScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1, // 🔥 IMPORTANT
    backgroundColor: "#0f172a",
    paddingTop: 20,
  },

  title: {
    color: "#fff",
    fontSize: 18,
    margin: 20,
    fontWeight: "bold",
  },

  menu: {
    flex: 1,
  },

  label: {
    color: "#fff", // 🔥 IMPORTANT (fix invisible text)
    fontSize: 15,
  },

  logout: {
    margin: 20,
    backgroundColor: "#dc2626",
    padding: 12,
    borderRadius: 10,
    alignItems: "center",
  },

  logoutText: {
    color: "#fff",
    fontWeight: "600",
  },
});
