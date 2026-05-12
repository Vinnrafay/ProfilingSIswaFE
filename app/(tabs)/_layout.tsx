import { Tabs } from "expo-router";
import type { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import type { LucideIcon } from "lucide-react-native";
import { FolderOpen, LayoutGrid, PlusSquare, User } from "lucide-react-native";
import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

type TabMeta = {
  label: string;
  icon: LucideIcon;
};

const TAB_META: Record<string, TabMeta> = {
  index: { label: "DASHBOARD", icon: LayoutGrid },
  portfolio: { label: "PORTOFOLIO", icon: FolderOpen },
  upload: { label: "UPLOAD", icon: PlusSquare },
  profile: { label: "PROFILE", icon: User },
};

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
      }}
      tabBar={(props) => <CustomTabBar {...props} />}>
      <Tabs.Screen name="index" />
      <Tabs.Screen name="portfolio" />
      <Tabs.Screen name="upload" />
      <Tabs.Screen name="profile" />
    </Tabs>
  );
}

function CustomTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  return (
    <View style={styles.tabBar}>
      {state.routes.map((route, index) => {
        const focused = state.index === index;
        const meta = TAB_META[route.name];

        if (!meta) {
          return null;
        }

        const onPress = () => {
          const event = navigation.emit({
            type: "tabPress",
            target: route.key,
            canPreventDefault: true,
          });

          if (!focused && !event.defaultPrevented) {
            navigation.navigate(route.name, route.params);
          }
        };

        const onLongPress = () => {
          navigation.emit({
            type: "tabLongPress",
            target: route.key,
          });
        };

        const { options } = descriptors[route.key];
        const accessibilityLabel = options.tabBarAccessibilityLabel;
        const testID = options.tabBarButtonTestID;
        const Icon = meta.icon;

        return (
          <Pressable
            key={route.key}
            accessibilityRole="button"
            accessibilityState={focused ? { selected: true } : {}}
            accessibilityLabel={accessibilityLabel}
            testID={testID}
            onPress={onPress}
            onLongPress={onLongPress}
            style={[
              styles.tabButton,
              index > 0 && styles.withDivider,
            ]}>
            <View
              style={[
                styles.tabButtonInner,
                focused && styles.tabButtonInnerActive,
              ]}>
              <Icon color="#111" size={20} strokeWidth={2.5} />
              <Text style={styles.tabText} numberOfLines={1}>
                {meta.label}
              </Text>
            </View>
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    flexDirection: "row",
    height: 76,
    paddingBottom: 0,
    borderTopWidth: 3,
    borderTopColor: "#000",
    borderLeftWidth: 3,
    borderLeftColor: "#000",
    borderRightWidth: 3,
    borderRightColor: "#000",
    backgroundColor: "#FFF",
    elevation: 0,
    shadowOpacity: 0,
  },
  tabButton: {
    flex: 1,
    backgroundColor: "#FFF",
  },
  tabButtonInner: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#FFF",
  },
  withDivider: {
    borderLeftWidth: 2,
    borderLeftColor: "#000",
  },
  tabButtonInnerActive: {
    backgroundColor: "#F9854E",
    borderWidth: 2,
    borderColor: "#000",
    marginHorizontal: 5,
    marginVertical: 4,
  },
  tabText: {
    marginTop: 4,
    fontSize: 10,
    fontWeight: "900",
    color: "#111",
    letterSpacing: 0.4,
  },
});
