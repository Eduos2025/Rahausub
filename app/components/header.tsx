import { useTheme } from "@/context/ThemeContext";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity } from "react-native";

const Header = ({ title }: { title: string }) => {
  const { isDark, colors } = useTheme();
  return (
    <LinearGradient
      colors={colors.gradient}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={styles.header}
    >
      <TouchableOpacity onPress={() => router.back()}>
        <Text style={[styles.headerLink, { color: colors.surface }]}>Back</Text>
      </TouchableOpacity>
      <Text
        style={[
          styles.headerTitle,
          {
            color: colors.surface,
          },
        ]}
      >
        {title}
      </Text>
      <TouchableOpacity>
        <Text style={[styles.headerLink, { color: colors.surface }]}>Help</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
};

export default Header;

const styles = StyleSheet.create({
  header: {
    paddingHorizontal: 18,
    paddingTop: 60,
    paddingBottom: 16,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  headerLink: {
    fontSize: 14,
    fontWeight: "600",
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: "700",
  },
});
