import {
  Text,
  View,
  TextInput,
  StyleSheet,
  KeyboardTypeOptions,
} from "react-native";
import { Controller } from "react-hook-form";

import { colors } from "@/constants/colors";

interface InputProps {
  name: string;
  control: any;
  placeholder?: string;
  rules?: object;
  error?: string;
  keyboardType: KeyboardTypeOptions;
}

export const Input = ({
  name,
  control,
  placeholder,
  rules,
  error,
  keyboardType,
}: InputProps) => {
  return (
    <View style={styles.container}>
      <Controller
        control={control}
        name={name}
        rules={rules}
        render={({ field: { onChange, onBlur, value } }) => {
          return (
            <TextInput
              style={styles.input}
              placeholder={placeholder}
              placeholderTextColor={"#AAA"}
              onBlur={onBlur}
              value={value}
              onChangeText={onChange}
              keyboardType={keyboardType}
            />
          );
        }}
      />
      {error && <Text style={styles.errorText}>{error}</Text>}
    </View>
  );
};

const styles = StyleSheet.create({
  container: { marginBottom: 16 },
  input: {
    height: 44,
    backgroundColor: colors.white,
    paddingHorizontal: 10,
    borderRadius: 4,
  },
  errorText: {
    color: "red",
    marginTop: 4,
  },
});
