import React from "react";
import { Text } from "react-native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";

import HomeScreen from "../screens/HomeScreen";
import NotificationsScreen from "../screens/NotificationsScreen";
import DetalhesProdutoScreen from "../screens/DetalhesProdutoScreen";
import SearchScreen from "../screens/SearchScreen";
import WalletScreen from "../screens/WalletScreen";
import OrdersScreen from "../screens/OrdersScreen";
import OrdersDetailsScreen from "../screens/OrderDetailsScreen";
import ProfileScreen from "../screens/ProfileScreen";
import CartScreen from "../screens/CartScreen";
import PaymentScreen from "../screens/PaymentScreen";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomeRoot" component={HomeScreen} />
      <Stack.Screen name="Notificacoes" component={NotificationsScreen} />
      <Stack.Screen name="DetalheProduto" component={DetalhesProdutoScreen} />
      <Stack.Screen name="Carrinho" component={CartScreen} />
      <Stack.Screen name="Pagamento" component={PaymentScreen} />
    </Stack.Navigator>
  );
}

function OrdersStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="OrdersRoot" component={OrdersScreen} />
      <Stack.Screen name="OrderDetails" component={OrdersDetailsScreen} />
    </Stack.Navigator>
  );
}

export default function AppTabs() {
  return (
    <Tab.Navigator
      initialRouteName="Início"
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarHideOnKeyboard: true,

        tabBarIcon: ({ color, focused }) => {
          const icons = {
            Início: focused ? "home-sharp" : "home-outline",
            Busca: focused ? "search" : "search-outline",
            Carteira: focused ? "wallet" : "wallet-outline",
            Pedidos: focused ? "receipt" : "receipt-outline",
            Perfil: focused ? "person" : "person-outline",
          };
          return <Ionicons name={icons[route.name]} size={22} color={color} />;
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
      <Tab.Screen name="Início" component={HomeStack} />
      <Tab.Screen name="Busca" component={SearchScreen} />
      <Tab.Screen name="Carteira" component={WalletScreen} />
      <Tab.Screen name="Pedidos" component={OrdersStack} />
      <Tab.Screen name="Perfil" component={ProfileScreen} />
    </Tab.Navigator>
  );
}
