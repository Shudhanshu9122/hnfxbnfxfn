import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
} from 'react-native';
import { WelcomeIllustration } from '../components/Illustrations';
import { colors, spacing, borderRadius, typography, shadows } from '../styles/theme';

const WelcomeScreen = ({ navigation }) => {
  const handleContinueWithGoogle = () => {
    navigation.navigate('ProfileSetup');
  };

  const handleContinueWithFacebook = () => {
    navigation.navigate('ProfileSetup');
  };

  const handleSignUp = () => {
    navigation.navigate('ProfileSetup');
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Wowians</Text>
        <TouchableOpacity style={styles.helpButton}>
          <Text style={styles.helpText}>?</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <Text style={styles.heading}>Your English journey starts here</Text>
        
        <View style={styles.illustrationContainer}>
          <WelcomeIllustration />
        </View>

        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={styles.googleButton}
            onPress={handleContinueWithGoogle}
          >
            <Text style={styles.googleButtonText}>Continue with Google</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.facebookButton}
            onPress={handleContinueWithFacebook}
          >
            <Text style={styles.facebookButtonText}>Continue with Facebook</Text>
          </TouchableOpacity>

          <TouchableOpacity 
            style={styles.signUpButton}
            onPress={handleSignUp}
          >
            <Text style={styles.signUpButtonText}>Sign Up</Text>
          </TouchableOpacity>
        </View>

        <Text style={styles.tagline}>Become a better version of yourself</Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
    paddingBottom: spacing.md,
  },
  title: {
    fontSize: typography.fontSize.xxxl,
    fontWeight: typography.fontWeight.bold,
    color: colors.text,
  },
  helpButton: {
    width: 30,
    height: 30,
    borderRadius: borderRadius.lg,
    backgroundColor: colors.border,
    justifyContent: 'center',
    alignItems: 'center',
  },
  helpText: {
    fontSize: typography.fontSize.lg,
    color: colors.textSecondary,
  },
  content: {
    flex: 1,
    backgroundColor: colors.white,
    borderTopLeftRadius: borderRadius.xl,
    borderTopRightRadius: borderRadius.xl,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xxxl,
    alignItems: 'center',
  },
  heading: {
    fontSize: typography.fontSize.xxxl,
    fontWeight: typography.fontWeight.bold,
    textAlign: 'center',
    marginBottom: spacing.xxxl,
    color: colors.text,
  },
  illustrationContainer: {
    width: '100%',
    marginBottom: 40,
  },
  buttonContainer: {
    width: '100%',
    gap: spacing.lg,
  },
  googleButton: {
    backgroundColor: colors.primary,
    borderRadius: borderRadius.round,
    paddingVertical: spacing.lg,
    alignItems: 'center',
    ...shadows.small,
  },
  googleButtonText: {
    color: colors.white,
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
  },
  facebookButton: {
    backgroundColor: colors.lightGray,
    borderRadius: borderRadius.round,
    paddingVertical: spacing.lg,
    alignItems: 'center',
    ...shadows.small,
  },
  facebookButtonText: {
    color: colors.text,
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
  },
  signUpButton: {
    backgroundColor: 'transparent',
    borderRadius: borderRadius.round,
    paddingVertical: spacing.lg,
    alignItems: 'center',
  },
  signUpButtonText: {
    color: colors.text,
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
  },
  tagline: {
    fontSize: typography.fontSize.md,
    color: colors.textLight,
    textAlign: 'center',
    marginTop: spacing.xl,
  },
});

export default WelcomeScreen;