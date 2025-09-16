import { View, Text, StyleSheet, ScrollView } from "react-native";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { router } from "expo-router";

import { colors } from "../../constants/colors";
import { Header } from "../../components/Header";
import { Select } from "@/components/Input/select";
import { Button } from "@/components/Button";
import {
  genderOptions,
  levelOptions,
  objectiveOptions,
} from "../../store/options";

import { useDataStore } from "../../store/data";

const schema = z.object({
  gender: z.string().min(1, "Seleciona o teu sexo"),
  level: z.string().min(1, "O nível é obrigatório"),
  objective: z.string().min(1, "Seleciona o teu nível"),
});

type FormData = z.infer<typeof schema>;

const Create = () => {
  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const setPageTwo = useDataStore((state) => state.setPageTwo);

  const handleCreate = (data: FormData) => {
    setPageTwo({
      gender: data.gender,
      level: data.level,
      objective: data.objective,
    });
    router.push("/nutrition");
  };

  return (
    <View style={styles.container}>
      <Header step="Passo 2" title="Finalizando informações" />
      <ScrollView style={styles.content}>
        <Text style={styles.label}>Sexo: </Text>
        <Select
          control={control}
          name="gender"
          placeholder="Seleciona o teu sexo"
          error={errors.gender?.message}
          options={genderOptions}
        />
        <Text style={styles.label}>Nível de atividade: </Text>
        <Select
          control={control}
          name="level"
          placeholder="Seleciona o teu nível de atividade física"
          error={errors.level?.message}
          options={levelOptions}
        />
        <Text style={styles.label}>Objetivo: </Text>
        <Select
          control={control}
          name="objective"
          placeholder="Seleciona o teu objetivo"
          error={errors.objective?.message}
          options={objectiveOptions}
        />
        <Button text="Avançar" onPress={handleSubmit(handleCreate)} />
      </ScrollView>
    </View>
  );
};
export default Create;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  label: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 8,
  },
  content: {
    paddingHorizontal: 16,
  },
});
