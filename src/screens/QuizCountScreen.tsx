import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { StackNavigationProp } from "@react-navigation/stack";
import { RouteProp } from "@react-navigation/native";
import { homeScreenStyles } from "../styles/HomeScreenStyles"; // 기존 스타일 재활용

type RootStackParamList = {
  Home: undefined;
  QuizCount: { quizType: string };
  Quiz: { numQuestions: number; quizType: string };
};

type QuizCountScreenNavigationProp = StackNavigationProp<RootStackParamList, "QuizCount">;
type QuizCountScreenRouteProp = RouteProp<RootStackParamList, "QuizCount">;

type Props = {
  navigation: QuizCountScreenNavigationProp;
  route: QuizCountScreenRouteProp;
};

const counts = [5, 10, 20];

export default function QuizCountScreen({ navigation, route }: Props) {
  const { quizType } = route.params;

  const selectCount = (numQuestions: number) => {
    navigation.navigate("Quiz", { numQuestions, quizType });
  };



  return (
    <View style={homeScreenStyles.container}>
      <Text style={homeScreenStyles.title}>문제 개수 선택</Text>
      {counts.map((count) => (
        <TouchableOpacity
          key={count}
          style={homeScreenStyles.button}
          onPress={() => selectCount(count)}
        >
          <Text style={homeScreenStyles.buttonText}>{`${count}문제 풀기`}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}