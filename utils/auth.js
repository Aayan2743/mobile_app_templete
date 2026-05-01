import AsyncStorage from "@react-native-async-storage/async-storage";

export const setLogin = async () => {
  await AsyncStorage.setItem("isLoggedIn", "true");
};

export const logout = async () => {
  await AsyncStorage.removeItem("isLoggedIn");
};

export const isLoggedIn = async () => {
  const value = await AsyncStorage.getItem("isLoggedIn");
  return value === "true";
};