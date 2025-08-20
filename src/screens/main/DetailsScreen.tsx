import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RootStackParamList } from '../../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Details'>;

export function DetailsScreen({ navigation, route }: Props) {
  const { id } = route.params;

  return (
    <SafeAreaView className="flex-1 bg-gray-50">
      <View className="flex-1 justify-center items-center px-4">
        <Text className="text-2xl font-bold text-gray-800 mb-4">
          Details Screen
        </Text>
        <Text className="text-lg text-gray-600 mb-8">
          ID: {id}
        </Text>
        <TouchableOpacity
          className="bg-gray-500 px-6 py-3 rounded-lg"
          onPress={() => navigation.goBack()}
        >
          <Text className="text-white font-medium text-lg">Go Back</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}
