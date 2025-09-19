import { StyleSheet } from 'react-native';
import { Colors, Spacing, FontSizes } from './theme'; // theme 파일 불러오기

export const resultScreenStyles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.background,
  },
  infoText: {
    fontSize: FontSizes.medium,
    color: Colors.textSecondary,
  },
  scoreText: {
    fontSize: FontSizes.xlarge,
    fontWeight: "bold",
    color: Colors.textPrimary,
    marginBottom: Spacing.xlarge,
  },
  percentContainer: {
    width: 150,
    height: 150,
    borderRadius: 75,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: Spacing.xlarge,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  percentText: {
    fontSize: FontSizes.xlarge,
    fontWeight: "bold",
    color: Colors.white,
  },
  restartButton: {
    backgroundColor: Colors.white, // 테마 색상 적용
    paddingVertical: Spacing.medium,
    paddingHorizontal: Spacing.xlarge,
    borderRadius: 10,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
  },
  restartButtonText: {
    color: Colors.tertiary,
    fontSize: FontSizes.medium,
    fontWeight: "bold",
  },
});