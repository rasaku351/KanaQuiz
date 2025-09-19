import * as React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Button } from "react-native";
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
            title: "Quiz",
            headerLeft: undefined,
            headerRight: () => (
              <Button title="🏠" onPress={() => navigation.navigate("Home")} />
            ),
            headerBackVisible: true,
          })}
        />
        <Stack.Screen
          name="Result"
          component={ResultScreen}
          options={({ navigation }) => ({
            title: "Result",
            headerLeft: undefined,
            headerRight: () => (
              <Button title="🏠" onPress={() => navigation.navigate("Home")} />
            ),
            headerBackVisible: false, // 뒤로가기 버튼 제거
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}