import { StyleSheet } from 'react-native';
import { Colors, Spacing, FontSizes } from './theme';

export const quizScreenStyles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.background,
    padding: Spacing.large,
  },
  progressText: {
    fontSize: FontSizes.small,
    color: Colors.textSecondary,
    marginBottom: Spacing.large,
  },
  questionContainer: {
    backgroundColor: Colors.white,
    padding: Spacing.xlarge,
    borderRadius: 15,
    marginBottom: Spacing.xlarge,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  kanaText: {
    fontSize: FontSizes.xlarge,
    fontWeight: "bold",
    color: Colors.textPrimary,
  },
  optionsContainer: {
    width: "100%",
    alignItems: "center",
  },
  optionButton: {
    width: "70%",
    backgroundColor: Colors.secondary,
    paddingVertical: Spacing.medium,
    borderRadius: 10,
    marginVertical: Spacing.small,
    alignItems: "center",
  },
  optionText: {
    fontSize: FontSizes.large,
    color: Colors.tertiary,
    fontWeight: "500",
  },
});