import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  TextInput,
  ScrollView,
} from 'react-native';
import { ProfileIllustration } from '../components/Illustrations';
import { colors, spacing, borderRadius, typography } from '../styles/theme';

const ProfileSetupScreen = ({ navigation }) => {
  const [fullName, setFullName] = useState('');
  const [selectedAgeRange, setSelectedAgeRange] = useState('');
  const [selectedGoal, setSelectedGoal] = useState('');

  const handleStartJourney = () => {
    navigation.navigate('SafeSpace');
  };

  const handleClose = () => {
    navigation.goBack();
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
            <Text style={styles.closeText}>×</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.illustrationContainer}>
          <ProfileIllustration />
        </View>

        <View style={styles.content}>
          <View style={styles.progressIndicator}>
            <View style={styles.activeDot} />
          </View>

          <Text style={styles.title}>Almost ready!</Text>

          <View style={styles.formContainer}>
            <Text style={styles.fieldLabel}>Full name</Text>
            <TextInput
              style={styles.textInput}
              value={fullName}
              onChangeText={setFullName}
              placeholder="Enter your full name"
              placeholderTextColor={colors.mediumGray}
            />

            <Text style={styles.fieldLabel}>Age range</Text>
            <View style={styles.dropdown}>
              <Text style={[styles.dropdownText, !selectedAgeRange && styles.placeholder]}>
                {selectedAgeRange || 'Age range'}
              </Text>
              <Text style={styles.dropdownArrow}>▼</Text>
            </View>

            <Text style={styles.fieldLabel}>Your goal for fluency in?</Text>
            <View style={styles.dropdown}>
              <Text style={[styles.dropdownText, !selectedGoal && styles.placeholder]}>
                {selectedGoal || 'Your goal for fluency in?'}
              </Text>
              <Text style={styles.dropdownArrow}>▼</Text>
            </View>

            <Text style={styles.disclaimer}>We'll personalize your experience</Text>

            <TouchableOpacity 
              style={styles.startButton}
              onPress={handleStartJourney}
            >
              <Text style={styles.startButtonText}>Start My Journey</Text>
            </TouchableOpacity>

            <Text style={styles.secureText}>Your data is secure</Text>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.md,
  },
  closeButton: {
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeText: {
    fontSize: typography.fontSize.xxxl,
    color: colors.textSecondary,
  },
  illustrationContainer: {
    marginVertical: spacing.xl,
  },
  content: {
    backgroundColor: colors.white,
    borderTopLeftRadius: borderRadius.xl,
    borderTopRightRadius: borderRadius.xl,
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xxxl,
    paddingBottom: 40,
  },
  progressIndicator: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: spacing.xl,
  },
  activeDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.primary,
  },
  title: {
    fontSize: typography.fontSize.xxxl,
    fontWeight: typography.fontWeight.bold,
    textAlign: 'center',
    marginBottom: spacing.xxxl,
    color: colors.text,
  },
  formContainer: {
    gap: spacing.xl,
  },
  fieldLabel: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.text,
    marginBottom: 5,
  },
  textInput: {
    borderWidth: 0,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    fontSize: typography.fontSize.lg,
    backgroundColor: colors.lightGray,
    color: colors.text,
  },
  dropdown: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 0,
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    backgroundColor: colors.lightGray,
  },
  dropdownText: {
    fontSize: typography.fontSize.lg,
    color: colors.text,
    flex: 1,
  },
  placeholder: {
    color: colors.mediumGray,
  },
  dropdownArrow: {
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
  },
  disclaimer: {
    fontSize: typography.fontSize.md,
    color: colors.textLight,
    textAlign: 'center',
    marginTop: spacing.md,
  },
  startButton: {
    backgroundColor: colors.secondary,
    borderRadius: borderRadius.round,
    paddingVertical: spacing.lg,
    alignItems: 'center',
    marginTop: spacing.xl,
  },
  startButtonText: {
    color: colors.text,
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
  },
  secureText: {
    fontSize: typography.fontSize.sm,
    color: colors.textLight,
    textAlign: 'center',
    marginTop: spacing.md,
  },
});

export default ProfileSetupScreen;