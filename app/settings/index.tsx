import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, SafeAreaView, Modal, StatusBar } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { Link } from 'expo-router';
import { styles } from '../../styles/settingsStyles';

// Define the types for our component's props
type MenuItemProps = {
  title: string;
  href: string;
};

//  Apply the types to the component's props
const MenuItem = ({ title, href }: MenuItemProps) => (
  <Link href={href as any} asChild>
    <TouchableOpacity style={styles.menuItem}>
      <Text style={styles.menuItemText}>{title}</Text>
      <Feather name="chevron-right" size={22} color="#757575" />
    </TouchableOpacity>
  </Link>
);

const SettingsIndexScreen = () => {
  const [logoutModalVisible, setLogoutModalVisible] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <Text style={styles.headerTitle}>Settings</Text>

      {/* User Info Card */}
      <View style={styles.userInfoCard}>
        <Image source={{ uri: 'https://i.pravatar.cc/150?u=jane' }} style={styles.avatar} />
        <View>
          <Text style={styles.userName}>Jane Cooper</Text>
          <Text style={styles.userEmail}>janecooper@email.com</Text>
        </View>
      </View>

      {/* Menu Sections */}
      <View style={styles.menuSection}>
        <MenuItem title="Profile" href="/settings/profile" />
        <MenuItem title="Change Password" href="/settings/password" />
        {/* You can add non-navigating items here if needed */}
      </View>

      <View style={styles.menuSection}>
        <MenuItem title="More" href="/settings/more" />
        <TouchableOpacity style={styles.menuItem} onPress={() => setLogoutModalVisible(true)}>
          <Text style={styles.menuItemText}>Log Out</Text>
          <Feather name="chevron-right" size={22} color="#757575" />
        </TouchableOpacity>
      </View>

      {/* Logout Modal */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={logoutModalVisible}
        onRequestClose={() => setLogoutModalVisible(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Are you sure you want to log out?</Text>
            <Text style={styles.modalSubtitle}>
              Log out will remove your access to personalized tracking and saved data until you log back in.
            </Text>
            <View style={styles.modalButtonContainer}>
              <TouchableOpacity
                style={[styles.modalButton, styles.cancelButton]}
                onPress={() => setLogoutModalVisible(false)}
              >
                <Text style={styles.buttonText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalButton, styles.primaryButton]}
                onPress={() => {
                  // Add logout logic here
                  setLogoutModalVisible(false);
                }}
              >
                <Text style={styles.buttonText}>Log Out</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

export default SettingsIndexScreen;