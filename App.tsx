import * as React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Button, TouchableOpacity, Text, StyleSheet, Platform } from "react-native";
import HomeScreen from "./src/screens/HomeScreen"; // 새로운 홈 화면
import QuizCountScreen from "./src/screens/QuizCountScreen"; // 새로 추가된 화면
import QuizScreen from "./src/screens/QuizScreen";
import ResultScreen from "./src/screens/ResultScreen";

// RootStackParamList 타입 명시
type RootStackParamList = {
  Home: undefined;
  QuizCount: { quizType: string };
  Quiz: { numQuestions: number; quizType: string };
  Result: { score: number; numQuestions: number };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  const headerHomeButton = (navigateToHome: () => void) => (
    <TouchableOpacity
      onPress={navigateToHome}
      style={styles.headerButton}
      hitSlop={{ top: 6, bottom: 6, left: 6, right: 6 }}
      accessibilityLabel="Go Home"
    >
      <Text style={styles.headerButtonText}>🏠</Text>
    </TouchableOpacity>
  );
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{
            title: "홈",
            headerLeft: () => null,
            headerBackVisible: false,
          }}
        />
        <Stack.Screen
          name="QuizCount"
          component={QuizCountScreen}
          options={{
            title: "문제 개수 선택",
          }}
        />
        <Stack.Screen
          name="Quiz"
          component={QuizScreen}
          options={({ navigation }) => ({
            title: "퀴즈",
            headerLeft: undefined,
            headerRight: () => headerHomeButton(() => navigation.navigate("Home")),
            headerBackVisible: true,
          })}
        />
        <Stack.Screen
          name="Result"
          component={ResultScreen}
          options={({ navigation }) => ({
            title: "결과",
            headerLeft: undefined,
            headerRight: () => headerHomeButton(() => navigation.navigate("Home")),
            headerBackVisible: false,
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  headerButton: {
    backgroundColor: Platform.OS === "ios" ? "transparent" : "#FFFFFF",
    paddingHorizontal: Platform.OS === "ios" ? 4 : 10,
    paddingVertical: Platform.OS === "ios" ? 2 : 6,
    borderRadius: Platform.OS === "ios" ? 0 : 8,
    borderWidth: Platform.OS === "ios" ? 0 : 1,
    borderColor: Platform.OS === "ios" ? "transparent" : "#E0E0E0",
  },
  headerButtonText: {
    fontSize: 18,
  },
});