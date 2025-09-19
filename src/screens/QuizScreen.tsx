import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { StackNavigationProp } from '@react-navigation/stack';
import { RouteProp } from "@react-navigation/native";
import { quizScreenStyles } from '../styles/QuizScreenStyles';
import { hiraganaList, katakanaList, kanaList, Kana } from "../data/KanaData";
import { Colors } from "../styles/theme";

type RootStackParamList = {
  Home: undefined;
  Quiz: { numQuestions: number; quizType: string };
  Result: { score: number; numQuestions: number };
};

type QuizScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Quiz'>;
type QuizScreenRouteProp = RouteProp<RootStackParamList, "Quiz">;

type Props = {
  navigation: QuizScreenNavigationProp;
  route: QuizScreenRouteProp;
};


export default function QuizScreen({ route, navigation }: Props) {
  const { numQuestions, quizType } = route.params;

  let quizData: Kana[] = [];
  if (quizType === "히라가나") {
    quizData = hiraganaList;
  } else if (quizType === "가타카나") {
    quizData = katakanaList;
  } else {
    quizData = kanaList;
  }

  // quizData에서 numQuestions 만큼 랜덤 추출
  const selectedQuestions = quizData
    .sort(() => Math.random() - 0.5)
    .slice(0, numQuestions);

  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [question, setQuestion] = useState<Kana | null>(null);
  const [options, setOptions] = useState<string[]>([]);
  const [isAnswered, setIsAnswered] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);

  useEffect(() => {
    generateNewQuestion();
  }, [current]);

  // quizData를 사용하도록 수정
  const generateNewQuestion = () => {
    setIsAnswered(false);
    setSelectedAnswer(null);

    const newQuestion = selectedQuestions[current];
    if (newQuestion) {
      setQuestion(newQuestion);

      // 보기 옵션도 quizData에서만 생성
      const randomOptions = quizData
        .filter(k => k.korean !== newQuestion.korean)
        .sort(() => Math.random() - 0.5)
        .slice(0, 3)
        .map(k => k.korean);

      const allOptions = [...randomOptions, newQuestion.korean].sort(() => Math.random() - 0.5);
      setOptions(allOptions);
    }
  };

  const checkAnswer = (answer: string) => {
    if (isAnswered) return; // 이미 답을 선택했다면 함수 종료

    setIsAnswered(true); // 답 선택 상태로 변경
    setSelectedAnswer(answer); // 선택한 답 저장

    let newScore = score;
    const isCorrect = question && answer === question.korean;
    if (isCorrect) {
      newScore += 1;
    }
    
    setTimeout(() => {
      if (current + 1 < numQuestions) {
        setCurrent(current + 1);
        setScore(newScore);
      } else {
        navigation.navigate("Result", { score: newScore, numQuestions });
      }
    }, 1000); // 1초 후 다음 문제로 넘어감
  };

  if (!question) {
    return <Text>로딩 중...</Text>;
  }

  // 버튼 스타일을 동적으로 결정하는 함수
  const getButtonStyle = (option: string) => {
    if (!isAnswered) {
      return quizScreenStyles.optionButton;
    }

    if (option === question.korean) {
      // 정답인 경우
      return [quizScreenStyles.optionButton, { backgroundColor: Colors.success }];
    } else if (option === selectedAnswer) {
      // 오답을 선택한 경우
      return [quizScreenStyles.optionButton, { backgroundColor: Colors.error }];
    } else {
      // 그 외 보기
      return quizScreenStyles.optionButton;
    }
  };

  return (
    <View style={quizScreenStyles.container}>
      <Text style={quizScreenStyles.progressText}>
        {current + 1} / {numQuestions}
      </Text>
      <View style={quizScreenStyles.questionContainer}>
        <Text style={quizScreenStyles.kanaText}>{question.kana}</Text>
      </View>
      <View style={quizScreenStyles.optionsContainer}>
        {options.map((opt, idx) => (
          <TouchableOpacity 
            key={idx} 
            onPress={() => checkAnswer(opt)} 
            style={getButtonStyle(opt)}
            disabled={isAnswered} // 답 선택 후 버튼 비활성화
          >
            <Text style={quizScreenStyles.optionText}>{opt}</Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}