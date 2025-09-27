import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { SafeSpaceIllustration } from '../components/Illustrations';
import { colors, spacing, borderRadius, typography } from '../styles/theme';

const SafeSpaceScreen = ({ navigation }) => {
  const handleStartPractice = () => {
    navigation.navigate('PlanSelection');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <Text style={styles.brandName}>Wowians</Text>
        </View>

        <View style={styles.content}>
          <Text style={styles.title}>Welcome to Your Safe English Practice Space</Text>

          <View style={styles.illustrationContainer}>
            <SafeSpaceIllustration />
          </View>

          <View style={styles.featuresContainer}>
            <Text style={styles.featureText}>Practice without judgment</Text>
            <Text style={styles.featureText}>Everyone is learning together</Text>
            <Text style={styles.featureText}>Mistakes help you grow</Text>
          </View>

          <View style={styles.benefitsContainer}>
            <Text style={styles.benefitLabel}>Anonymous practice sessions</Text>
            <Text style={styles.benefitLabel}>Supportive mentors</Text>
            <Text style={styles.benefitLabel}>500+ success stories</Text>
          </View>

          <View style={styles.statsContainer}>
            <Text style={styles.statsText}>87% gain confidence in 6 months</Text>
            <View style={styles.progressBar}>
              <View style={styles.progress} />
            </View>
          </View>

          <TouchableOpacity 
            style={styles.startButton}
            onPress={handleStartPractice}
          >
            <Text style={styles.startButtonText}>I'm Ready to Start ♡</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#E8E3FF',
  },
  scrollView: {
    flex: 1,
  },
  header: {
    paddingHorizontal: spacing.xl,
    paddingTop: spacing.xl,
    paddingBottom: spacing.md,
    alignItems: 'center',
  },
  brandName: {
    fontSize: typography.fontSize.xxl,
    fontWeight: typography.fontWeight.bold,
    color: colors.primary,
  },
  content: {
    paddingHorizontal: spacing.xl,
    paddingBottom: 40,
  },
  title: {
    fontSize: typography.fontSize.title,
    fontWeight: typography.fontWeight.bold,
    textAlign: 'center',
    marginBottom: spacing.xxxl,
    color: colors.primary,
    lineHeight: 36,
  },
  illustrationContainer: {
    marginBottom: spacing.xxxl,
  },
  featuresContainer: {
    alignItems: 'center',
    marginBottom: spacing.xxxl,
    gap: spacing.sm,
  },
  featureText: {
    fontSize: typography.fontSize.lg,
    color: colors.text,
    textAlign: 'center',
  },
  benefitsContainer: {
    alignItems: 'center',
    marginBottom: spacing.xxxl,
    gap: 6,
  },
  benefitLabel: {
    fontSize: typography.fontSize.md,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  statsContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  statsText: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: colors.text,
    textAlign: 'center',
    marginBottom: spacing.md,
  },
  progressBar: {
    width: 200,
    height: 8,
    backgroundColor: colors.border,
    borderRadius: 4,
    overflow: 'hidden',
  },
  progress: {
    width: '87%',
    height: '100%',
    backgroundColor: colors.primary,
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
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.semibold,
  },
});

export default SafeSpaceScreen;