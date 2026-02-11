import { Text, View, Button } from "react-native";
import { useRouter } from 'expo-router';
import { useLayoutEffect } from 'react';
import { useNavigation } from '@react-navigation/native';

export default function Index() {
  const router = useRouter();
  const navigation = useNavigation();

  useLayoutEffect(() => {
    navigation.setOptions({ title: 'Home' });
  }, [navigation]);

  return (
    <View
      style={{
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Text>Home Screen</Text>
      <Text>Welcome to the home page.</Text>
      <Button title="Go to Details" onPress={() => router.push('/details' as any)} />
    </View>
  );
}
