import { Text, View, Button } from "react-native";
import { useRouter } from 'expo-router';

export default function Index() {
  const router = useRouter();

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Home Tab</Text>
      <Text>Welcome to the home tab.</Text>
      <Button title="Go to Details" onPress={() => router.push('/details' as any)} />
    </View>
  );
}