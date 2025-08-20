import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Home'>;

export function HomeScreen({ navigation }: Props) {
  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="flex-1 justify-center items-center px-4">
        <Text className="text-3xl font-bold text-gray-800 mb-4">
          Welcome to Hybrid App!
        </Text>
        <Text className="text-lg text-gray-600 text-center mb-8">
          This app uses Expo's hybrid approach with React Navigation and NativeWind.
        </Text>
        <TouchableOpacity
          className="bg-blue-500 px-6 py-3 rounded-lg"
          onPress={() => navigation.navigate('Details', { id: '123' })}
        >
          <Text className="text-white font-medium text-lg">Go to Details</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
