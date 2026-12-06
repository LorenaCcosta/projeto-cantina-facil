import React from "react";
import { View } from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { ROUTES } from "./routes";
import AppTabs from "./AppTabs";
import FloatingCartButton from "../components/FloatingCartButton";
import LoginScreen from "../screens/LoginScreen";
import RegisterScreen from "../screens/RegisterScreen";
import ResetPasswordScreen from "../screens/ResetPasswordScreen";
import ProductDetailsScreen from "../screens/ProductDetailsScreen";
import CartScreen from "../screens/CartScreen";
import PaymentScreen from "../screens/PaymentScreen";

const Stack = createNativeStackNavigator();

function withCartFab(Component) {
  return function WrappedWithCartFab(props) {
    return (
      <View style={{ flex: 1 }}>
        <Component {...props} />
        <FloatingCartButton />
      </View>
    );
  };
}

// Defined outside RootNavigator to keep a stable component reference across renders
const AppTabsWithCart = withCartFab(AppTabs);

export default function RootNavigator() {
  return (
    <Stack.Navigator
      initialRouteName={ROUTES.LOGIN}
      screenOptions={{ headerShown: false }}
    >
      <Stack.Screen name={ROUTES.LOGIN} component={LoginScreen} />
      <Stack.Screen name={ROUTES.REGISTER} component={RegisterScreen} />
      <Stack.Screen name={ROUTES.RECOVER_ACCOUNT} component={ResetPasswordScreen} />
      <Stack.Screen name={ROUTES.TABS} component={AppTabsWithCart} />
      <Stack.Screen name={ROUTES.PRODUCT_DETAILS} component={ProductDetailsScreen} />
      <Stack.Screen name={ROUTES.CART} component={CartScreen} />
      <Stack.Screen name={ROUTES.PAYMENT} component={PaymentScreen} />
    </Stack.Navigator>
  );
}
