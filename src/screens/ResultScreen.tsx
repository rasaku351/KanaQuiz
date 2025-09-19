import React from "react";
import { View, Text, TouchableOpacity } from "react-native";
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from '@react-navigation/native';
import { resultScreenStyles } from '../styles/ResultScreenStyles';
import { Colors } from "../styles/theme";
// ConfettiCannon 컴포넌트 임포트
import ConfettiCannon from 'react-native-confetti-cannon';

type RootStackParamList = {
  Home: undefined;
  Quiz: { numQuestions: number };
  Result: { score: number; numQuestions: number };
};

type ResultScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Result'>;
type ResultScreenRouteProp = RouteProp<RootStackParamList, 'Result'>;

type Props = {
  navigation: ResultScreenNavigationProp;
  route: ResultScreenRouteProp;
};

export default function ResultScreen({ route, navigation }: Props) {
  const { score, numQuestions } = route.params;
  const percent = Math.round((score / numQuestions) * 100);

  return (
    <View style={resultScreenStyles.container}>
      {/* 100%일 때만 ConfettiCannon 렌더링 */}
      {percent === 100 && (
        <ConfettiCannon 
          count={200} // 발사될 파티클의 수
          origin={{ x: -10, y: -10 }} // 발사 시작 위치 (화면 왼쪽 위)
          fallSpeed={4000} // 파티클이 떨어지는 속도
        />
      )}

      <Text style={resultScreenStyles.infoText}>
        총 {numQuestions}문제 중
      </Text>
      <Text style={resultScreenStyles.scoreText}>
        {score}개 정답
      </Text>
      
      <View style={[
        resultScreenStyles.percentContainer, 
        { backgroundColor: percent === 100 ? '#FFD700' : Colors.primary }
      ]}>
        <Text style={resultScreenStyles.percentText}>{percent}%</Text>
      </View>

      <TouchableOpacity
        style={resultScreenStyles.restartButton}
        onPress={() => navigation.navigate("Home")}
      >
        <Text style={resultScreenStyles.restartButtonText}>다시 하기</Text>
      </TouchableOpacity>
    </View>
  );
}