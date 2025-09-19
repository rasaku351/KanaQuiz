// HomeScreenStyles.ts
import { StyleSheet } from 'react-native';
import { Colors, Spacing, FontSizes } from './theme';

export const homeScreenStyles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: Colors.background,
  },
  title: {
    fontSize: FontSizes.large,
    fontWeight: "bold",
    marginBottom: Spacing.xlarge,
    color: Colors.textPrimary,
  },
  button: {
    width: "70%",
    backgroundColor: Colors.primary,
    paddingVertical: Spacing.medium,
    borderRadius: 10,
    marginVertical: Spacing.small,
    alignItems: "center",
  },
  buttonText: {
    color: Colors.white,
    fontSize: FontSizes.medium,
    fontWeight: "bold",
  },
});