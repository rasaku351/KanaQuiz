import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { StackNavigationProp } from '@react-navigation/stack';
import { homeScreenStyles } from "../styles/HomeScreenStyles"; // 기존 스타일 재활용

type RootStackParamList = {
  Home: undefined;
  QuizCount: { quizType: string };
};

type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Home'>;

type Props = {
  navigation: HomeScreenNavigationProp;
};

const quizTypes = ["히라가나", "가타카나", "히라가나/가타카나"];

export default function HomeScreen({ navigation }: Props) {
  const selectQuizType = (type: string) => {
    navigation.navigate("QuizCount", { quizType: type });
  };

  return (
    <View style={homeScreenStyles.container}>
      <Text style={homeScreenStyles.title}>퀴즈 종류 선택</Text>
      {quizTypes.map((type) => (
        <TouchableOpacity
          key={type}
          style={homeScreenStyles.button}
          onPress={() => selectQuizType(type)}
        >
          <Text style={homeScreenStyles.buttonText}>{type}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}