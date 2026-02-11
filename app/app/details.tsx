import { View, Text, Button } from 'react-native';
import { useRouter } from 'expo-router';
import { useLayoutEffect } from 'react';
import { useNavigation } from '@react-navigation/native';

export default function Details() {
  const router = useRouter();
  const navigation = useNavigation();

  useLayoutEffect(() => {
    navigation.setOptions({ title: 'Details' });
  }, [navigation]);

  return (
    <View
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Text>Details Screen</Text>
      <Text>This is the details page.</Text>
      <Button title="Go Back to Home" onPress={() => router.push('/')} />
    </View>
  );
}