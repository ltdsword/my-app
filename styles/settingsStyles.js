import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  // ---- Global ----
  container: {
    flex: 1,
    backgroundColor: '#121212',
  },
  // ---- Main Settings Header ----
  headerTitle: {
    fontFamily: 'SpaceGrotesk-SemiBold',
    fontSize: 24,
    color: '#FFFFFF',
    paddingHorizontal: 24,
    paddingTop: 16,
    paddingBottom: 20,
  },
  // ---- Custom Header for Sub-screens ----
  customHeaderContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  backButton: {
    position: 'absolute',
    left: 16,
    zIndex: 1,
    padding: 8, // Add padding to make it easier to press
  },
  customHeaderTitle: {
    flex: 1,
    textAlign: 'center',
    fontFamily: 'SpaceGrotesk-SemiBold',
    fontSize: 22,
    color: '#FFF',
  },
  // ---- User Info Card ----
  userInfoCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#2C2C2E',
    marginHorizontal: 24,
    padding: 16,
    borderRadius: 20,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 16,
  },
  userName: {
    fontFamily: 'SpaceGrotesk-SemiBold',
    fontSize: 18,
    color: '#FFFFFF',
  },
  userEmail: {
    fontFamily: 'SpaceGrotesk-Regular',
    fontSize: 14,
    color: '#AEAEB2',
    marginTop: 4,
  },
  // ---- Menu Sections ----
  menuSection: {
    backgroundColor: '#2C2C2E',
    marginHorizontal: 24,
    marginTop: 24,
    borderRadius: 20,
    overflow: 'hidden',
  },
  menuItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 18,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#3A3A3C',
  },
  menuItemText: {
    fontFamily: 'SpaceGrotesk-Regular',
    fontSize: 17,
    color: '#FFFFFF',
  },
  // ---- Modal Styles ----
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 24,
  },
  modalContent: {
    backgroundColor: '#2C2C2E',
    borderRadius: 24,
    padding: 24,
    alignItems: 'center',
    width: '100%',
  },
  modalTitle: {
    fontFamily: 'SpaceGrotesk-SemiBold',
    fontSize: 20,
    color: '#FFF',
    textAlign: 'center',
    marginTop: 16,
  },
  modalSubtitle: {
    fontFamily: 'SpaceGrotesk-Regular',
    fontSize: 15,
    color: '#A0A0A0',
    textAlign: 'center',
    marginTop: 8,
    marginBottom: 24,
    lineHeight: 22,
  },
  modalButtonContainer: {
    flexDirection: 'row',
    width: '100%',
  },
  modalButton: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 16,
    alignItems: 'center',
  },
  cancelButton: {
    backgroundColor: '#3A3A3C',
    marginRight: 8,
  },
  primaryButton: {
    backgroundColor: '#FF7622',
    marginLeft: 8,
  },
  buttonText: {
    fontFamily: 'SpaceGrotesk-SemiBold',
    fontSize: 16,
    color: '#FFF',
  },
  // ---- Delete Account Modal Specific ----
  modalAvatar: {
    width: 70,
    height: 70,
    borderRadius: 35,
    marginBottom: 12,
  },
});