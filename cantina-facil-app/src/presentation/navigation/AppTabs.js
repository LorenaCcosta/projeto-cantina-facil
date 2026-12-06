import React from "react";
import { Text } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";

import { ROUTES } from "./routes";
import HomeScreen from "../screens/HomeScreen";
import NotificationsScreen from "../screens/NotificationsScreen";
import SearchScreen from "../screens/SearchScreen";
import WalletScreen from "../screens/WalletScreen";
import OrdersScreen from "../screens/OrdersScreen";
import OrderDetailsScreen from "../screens/OrderDetailsScreen";
import ProfileScreen from "../screens/ProfileScreen";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

const TAB_ICONS = {
  [ROUTES.HOME_TAB]: { active: "home-sharp", inactive: "home-outline" },
  [ROUTES.SEARCH_TAB]: { active: "search", inactive: "search-outline" },
  [ROUTES.WALLET_TAB]: { active: "wallet", inactive: "wallet-outline" },
  [ROUTES.ORDERS_TAB]: { active: "receipt", inactive: "receipt-outline" },
  [ROUTES.PROFILE_TAB]: { active: "person", inactive: "person-outline" },
};

function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name={ROUTES.HOME_ROOT} component={HomeScreen} />
      <Stack.Screen name={ROUTES.NOTIFICATIONS} component={NotificationsScreen} />
    </Stack.Navigator>
  );
}

function OrdersStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name={ROUTES.ORDERS_ROOT} component={OrdersScreen} />
      <Stack.Screen name={ROUTES.ORDER_DETAILS} component={OrderDetailsScreen} />
    </Stack.Navigator>
  );
}

export default function AppTabs() {
  return (
    <Tab.Navigator
      initialRouteName={ROUTES.HOME_TAB}
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarHideOnKeyboard: true,
        tabBarIcon: ({ color, focused }) => {
          const iconPair = TAB_ICONS[route.name] || {
            active: "ellipse",
            inactive: "ellipse-outline",
          };
          const iconName = focused ? iconPair.active : iconPair.inactive;
          return <Ionicons name={iconName} size={22} color={color} />;
        },
        tabBarLabel: ({ focused, color }) => (
          <Text style={{ fontSize: 12, color, fontWeight: focused ? "700" : "500" }}>
            {route.name}
          </Text>
        ),
        tabBarActiveTintColor: "#000",
        tabBarInactiveTintColor: "gray",
        tabBarStyle: {
          height: 60,
          paddingBottom: 6,
          paddingTop: 6,
        },
      })}
    >
      <Tab.Screen name={ROUTES.HOME_TAB} component={HomeStack} />
      <Tab.Screen name={ROUTES.SEARCH_TAB} component={SearchScreen} />
      <Tab.Screen name={ROUTES.WALLET_TAB} component={WalletScreen} />
      <Tab.Screen name={ROUTES.ORDERS_TAB} component={OrdersStack} />
      <Tab.Screen name={ROUTES.PROFILE_TAB} component={ProfileScreen} />
    </Tab.Navigator>
  );
}
