import AsyncStorage from "@react-native-async-storage/async-storage";
import { router } from "expo-router";
import { useEffect } from "react";
import {
  Image,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { useTheme } from "../context/ThemeContext";
import GradientButton from "./components/buttons";
import { verifyToken } from "./utils/verify-token";

const AppLogo = require("@/assets/images/rahau sub.png");

export default function Index() {
  const { isDark, colors } = useTheme();

  useEffect(() => {
    const checkLoginStatus = async () => {
      try {
        const userToken = await AsyncStorage.getItem("userToken");

        if (!userToken) return;

        const isVerified = await verifyToken(userToken);

  

        if (!isVerified) router.replace("/Login");

        router.replace("/Dashboard");
      } catch (error) {
        console.error("Error checking login status:", error);
      }
    };

    checkLoginStatus();
  }, []);

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: colors.background,
        justifyContent: "space-between",
        paddingVertical: 40,
        paddingHorizontal: 20,
        alignItems: "center",
      }}
    >
      <View>
        <StatusBar barStyle={isDark ? "light-content" : "dark-content"} />

        <Text style={[styles.welcome, { color: colors.text }]}>Welcome To</Text>

        <View style={styles.logoContainer}>
          <Image source={AppLogo} style={styles.logo} resizeMode="contain" />
        </View>

        <Text
          style={[styles.titleText, styles.tagline, { color: colors.text }]}
        >
          Fast. Simple. Reliable.
        </Text>
      </View>

      <View style={{ marginBottom: 50 }}>
        <Text
          style={[
            styles.titleText,
            styles.description,
            { color: colors.textMuted },
          ]}
        >
          Your one-stop destination for instant airtime, affordable data
          bundles, and seamless utility bill payments. Experience connectivity
          without limits.
        </Text>

        <GradientButton
          title="Get Started"
          onPress={() => router.push("/Register")}
        />

        <TouchableOpacity onPress={() => router.push("/Login")}>
          <Text
            style={{
              fontSize: 16,
              textAlign: "center",
              marginTop: 20,
              color: colors.primary,
            }}
          >
            Already Have an Account? Log In
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  logoContainer: {
    justifyContent: "center",
    alignItems: "center",
    marginVertical: 20,
  },

  logo: {
    width: 150,
    height: 150,
    borderRadius: 10,
  },

  titleText: {
    fontSize: 17,
    textAlign: "center",
    marginHorizontal: 30,
  },

  welcome: {
    textAlign: "center",
    fontSize: 24,
    marginBottom: 10,
    fontWeight: "600",
  },

  tagline: {
    fontSize: 14,
  },

  description: {
    fontSize: 15,
    marginHorizontal: 15,
    marginBottom: 20,
  },
});
