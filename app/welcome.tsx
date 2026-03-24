import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  Pressable,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { AntDesign, Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

export default function WelcomeScreen() {
  return (
    <LinearGradient
      colors={['#4776E6', '#8E54E9', '#FF6FD8']}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={styles.gradient}
    >
      <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
        {/* Top-right contact link */}
        <View style={styles.topBar}>
          <Pressable style={styles.contactButton} onPress={() => {}}>
            <Text style={styles.contactText}>Contact us</Text>
          </Pressable>
        </View>

        {/* Logo + wordmark centred in upper half */}
        <View style={styles.brandSection}>
          <View style={styles.logoContainer}>
            <View style={styles.logoOuter}>
              <View style={styles.logoInner} />
              <View style={styles.logoAccent} />
            </View>
          </View>
          <Text style={styles.appName}>LinkUp</Text>
        </View>

        {/* Auth buttons */}
        <View style={styles.authSection}>
          {/* Continue with Google */}
          <TouchableOpacity
            style={styles.glassButton}
            activeOpacity={0.7}
            onPress={() => {}}
          >
            <View style={styles.buttonContent}>
              <AntDesign name="google" size={20} color="#FFFFFF" />
              <Text style={styles.glassButtonText}>Continue with Google</Text>
            </View>
          </TouchableOpacity>

          {/* Continue with Apple */}
          <TouchableOpacity
            style={styles.glassButton}
            activeOpacity={0.7}
            onPress={() => {}}
          >
            <View style={styles.buttonContent}>
              <AntDesign name="apple1" size={20} color="#FFFFFF" />
              <Text style={styles.glassButtonText}>Continue with Apple</Text>
            </View>
          </TouchableOpacity>

          {/* Continue with Password */}
          <TouchableOpacity
            style={styles.glassButton}
            activeOpacity={0.7}
            onPress={() => {}}
          >
            <View style={styles.buttonContent}>
              <Feather name="lock" size={20} color="#FFFFFF" />
              <Text style={styles.glassButtonText}>Continue with Password</Text>
            </View>
          </TouchableOpacity>

          {/* Sign up — solid white button */}
          <TouchableOpacity
            style={styles.signUpButton}
            activeOpacity={0.85}
            onPress={() => {}}
          >
            <Text style={styles.signUpButtonText}>Sign up</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  gradient: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  topBar: {
    alignItems: 'flex-end',
    paddingHorizontal: 24,
    paddingTop: 8,
  },
  contactButton: {
    paddingVertical: 4,
    paddingHorizontal: 2,
  },
  contactText: {
    color: 'rgba(255,255,255,0.7)',
    fontSize: 14,
    fontWeight: '400',
  },

  /* Brand section */
  brandSection: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingBottom: 40,
  },
  logoContainer: {
    marginBottom: 20,
  },
  logoOuter: {
    width: 88,
    height: 88,
    borderRadius: 26,
    backgroundColor: 'rgba(255,255,255,0.18)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
    borderColor: 'rgba(255,255,255,0.4)',
    position: 'relative',
  },
  logoInner: {
    width: 44,
    height: 44,
    borderRadius: 13,
    backgroundColor: '#FFFFFF',
    transform: [{ rotate: '12deg' }],
  },
  logoAccent: {
    position: 'absolute',
    bottom: 16,
    right: 16,
    width: 18,
    height: 18,
    borderRadius: 5,
    backgroundColor: 'rgba(255,255,255,0.6)',
    transform: [{ rotate: '12deg' }],
  },
  appName: {
    fontSize: 36,
    fontWeight: '700',
    color: '#FFFFFF',
    letterSpacing: 1,
  },

  /* Auth section */
  authSection: {
    paddingHorizontal: 24,
    paddingBottom: 16,
    gap: 12,
  },
  glassButton: {
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.35)',
    borderRadius: 50,
    paddingVertical: 15,
    paddingHorizontal: 24,
    backgroundColor: 'rgba(255,255,255,0.15)',
  },
  buttonContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },
  glassButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  signUpButton: {
    borderRadius: 50,
    paddingVertical: 15,
    paddingHorizontal: 24,
    backgroundColor: '#FFFFFF',
    marginTop: 4,
  },
  signUpButtonText: {
    color: '#6B3FD4',
    fontSize: 15,
    fontWeight: '700',
    textAlign: 'center',
  },
});
