import { Text, Pressable, StyleSheet } from "react-native";
import { colors } from "../../constants/colors";

interface ButtonProps {
  onPress: () => void;
  text: string;
}

export const Button = ({ text, onPress }: ButtonProps) => {
  return (
    <Pressable style={styles.button} onPress={onPress}>
      <Text style={styles.buttonText}>{text}</Text>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.blue,
    height: 44,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 4,
  },
  buttonText: { color: colors.white, fontWeight: "bold", fontSize: 16 },
});
