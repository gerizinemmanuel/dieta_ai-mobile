import { View, Text, StyleSheet, ScrollView } from "react-native";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { router } from "expo-router";

import { useDataStore } from "../../store/data";
import { colors } from "../../constants/colors";
import { Header } from "../../components/Header";
import { Input } from "../../components/Input";
import { Button } from "@/components/Button";

const schema = z.object({
  name: z.string().min(1, { message: "O nome é obrigatório" }),
  weight: z.string().min(1, { message: "O peso é obrigatório" }),
  height: z.string().min(1, { message: "A altura é obrigatória" }),
  age: z.string().min(1, { message: "A idade é obrigatória" }),
});

type FormData = z.infer<typeof schema>;

const Step = () => {
  const {
    control,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const setPageOne = useDataStore((state) => state.setPageOne);

  const handleCreate = (data: FormData) => {
    console.log(data);
    setPageOne({
      name: data.name,
      weight: data.weight,
      height: data.height,
      age: data.age,
    });
    router.push("/create");
  };

  return (
    <View style={styles.container}>
      <Header title={"Vamos Começar"} step={"Passo 1"} />
      <ScrollView style={styles.content}>
        <Text style={styles.label}>Nome: </Text>
        <Input
          name={"name"}
          control={control}
          placeholder="Digita o teu nome"
          error={errors.name?.message}
          keyboardType="default"
        />
        <Text style={styles.label}>O teu peso atual em kilogramas</Text>
        <Input
          name={"weight"}
          control={control}
          placeholder="Ex.: 75"
          error={errors.weight?.message}
          keyboardType="numeric"
        />
        <Text style={styles.label}>A tua altura em metros</Text>
        <Input
          name={"height"}
          control={control}
          placeholder="Ex.: 1.75"
          error={errors.height?.message}
          keyboardType="numeric"
        />
        <Text style={styles.label}>A tua idade</Text>
        <Input
          name={"age"}
          control={control}
          placeholder="Ex.: 25"
          error={errors.age?.message}
          keyboardType="numeric"
        />
        <Button text="Avançar" onPress={handleSubmit(handleCreate)} />
      </ScrollView>
    </View>
  );
};
export default Step;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  content: {
    paddingHorizontal: 16,
  },
  label: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 8,
  },
});
