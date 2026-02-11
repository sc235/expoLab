import { Text, View } from "react-native";

export default function Settings() {
  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Settings Tab</Text>
      <Text>Configure your app settings here.</Text>
    </View>
  );
}