import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  SafeAreaView,
  TextInput,
  ScrollView,
} from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { styles } from '../../styles/settingsStyles';


// 1. We create a "blueprint" describing the inputs for our header.
type CustomHeaderProps = {
  title: string; // `title` must be a string (text)
  onBackPress: () => void; // `onBackPress` must be a function that does something
};

// 2. We apply that blueprint to our component's inputs.
const CustomHeader = ({ title, onBackPress }: CustomHeaderProps) => (
  <View style={styles.customHeaderContainer}>
    <TouchableOpacity onPress={onBackPress} style={styles.backButton}>
      <Feather name="chevron-left" size={28} color="#FFF" />
    </TouchableOpacity>
    <Text style={styles.customHeaderTitle}>{title}</Text>
  </View>
);


const MyProfileScreen = () => {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.container}>
      <CustomHeader title="My Profile" onBackPress={() => router.back()} />

      {/* --- Rest of the UI for the profile screen --- */}
      <ScrollView contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 40 }}>
        <View style={{ alignItems: 'center', marginVertical: 20 }}>
          <Image
            source={{ uri: 'https://i.pravatar.cc/150?u=jane' }}
            style={{ width: 100, height: 100, borderRadius: 50 }}
          />
          <TouchableOpacity 
            style={{ 
              position: 'absolute', 
              bottom: 5, 
              right: '35%', 
              backgroundColor: '#FF7622', 
              padding: 8, 
              borderRadius: 15 
            }}
          >
            <Feather name="edit-2" size={16} color="#FFF" />
          </TouchableOpacity>
        </View>

        <View style={{ width: '100%' }}>
            <Text style={{ fontFamily: 'SpaceGrotesk-Regular', fontSize: 14, color: '#E0E0E0', marginBottom: 8, marginTop: 16 }}>Name</Text>
            <TextInput
                style={{ backgroundColor: '#2C2C2E', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 14, fontFamily: 'SpaceGrotesk-Regular', fontSize: 16, color: '#FFF' }}
                defaultValue="Jane Cooper"
                placeholderTextColor="#666"
            />

            <Text style={{ fontFamily: 'SpaceGrotesk-Regular', fontSize: 14, color: '#E0E0E0', marginBottom: 8, marginTop: 16 }}>Email</Text>
            <TextInput
                style={{ backgroundColor: '#2C2C2E', borderRadius: 12, paddingHorizontal: 16, paddingVertical: 14, fontFamily: 'SpaceGrotesk-Regular', fontSize: 16, color: '#FFF' }}
                defaultValue="janecooper@email.com"
                keyboardType="email-address"
                placeholderTextColor="#666"
            />
            {/* You can add DOB, Gender, etc. here if needed */}
        </View>

        <TouchableOpacity style={{ backgroundColor: '#FF7622', paddingVertical: 18, borderRadius: 16, alignItems: 'center', marginTop: 40 }}>
          <Text style={{ fontFamily: 'SpaceGrotesk-SemiBold', fontSize: 18, color: '#FFF' }}>Save</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
};

export default MyProfileScreen;