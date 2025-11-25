import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import LanguageScreen from "./src/screens/LanguageScreen";
import InterestScreen from "./src/screens/InterestScreen";
import LocationScreen from "./src/screens/LocationScreen";
import HomeScreen from "./src/screens/HomeScreen";

export type RootStackParamList = {
  Language: undefined;
  Interest: undefined;
  Location: undefined;
  Home: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Language" component={LanguageScreen} />
        <Stack.Screen name="Interest" component={InterestScreen} />
        <Stack.Screen name="Location" component={LocationScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />

      </Stack.Navigator>
    </NavigationContainer>
  );
}
