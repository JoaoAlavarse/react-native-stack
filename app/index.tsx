import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Link, useNavigation } from "expo-router";
import { Button, View } from "react-native";

type Screens = {
  teladois: undefined;
};

type NavigationProps = NativeStackNavigationProp<Screens>;

export default function Index() {
  const navigation = useNavigation<NavigationProps>();

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Button
        title="Navegar Botao"
        onPress={() => navigation.navigate("teladois")}
      />

      <Link href="/teladois">Navegar</Link>
    </View>
  );
}
