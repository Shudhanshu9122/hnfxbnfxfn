import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { colors, spacing, borderRadius, typography, shadows } from '../styles/theme';

const PlanSelectionScreen = ({ navigation }) => {
  const handleBackPress = () => {
    navigation.goBack();
  };

  const handleReserveNow = () => {
    console.log('Reserved free session');
  };

  const handleGetStarted = () => {
    navigation.navigate('Pricing');
  };

  const handleQuestionsAboutPlans = () => {
    console.log('Questions about plans');
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <TouchableOpacity onPress={handleBackPress} style={styles.backButton}>
            <Text style={styles.backText}>‹</Text>
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Choose What Works for You</Text>
        </View>

        <View style={styles.content}>
          {/* Free Plan Card */}
          <View style={styles.planCard}>
            <View style={styles.planHeader}>
              <Text style={styles.planType}>FREE</Text>
              <View style={styles.iconContainer}>
                <View style={styles.icon} />
              </View>
            </View>
            
            <Text style={styles.planTitle}>Happening this Saturday</Text>
            <Text style={styles.planSubtitle}>Experience our community risk-free</Text>
            <Text style={styles.planDescription}>Try your one free session</Text>

            <TouchableOpacity 
              style={styles.reserveButton}
              onPress={handleReserveNow}
            >
              <Text style={styles.reserveButtonText}>Reserve Now</Text>
            </TouchableOpacity>
          </View>

          {/* Paid Plan Card */}
          <View style={[styles.planCard, styles.paidPlanCard]}>
            <View style={styles.planHeader}>
              <Text style={styles.paidPlanType}>PAID</Text>
              <View style={styles.iconContainer}>
                <View style={styles.icon} />
              </View>
            </View>
            
            <Text style={styles.paidPlanTitle}>Join Daily Growth Program</Text>
            <Text style={styles.planSubtitle}>Daily practice → faster results</Text>

            <View style={styles.featuresContainer}>
              <View style={styles.feature}>
                <Text style={styles.featureIcon}>🎯</Text>
                <Text style={styles.featureText}>Dedicated mentor support</Text>
              </View>
              <View style={styles.feature}>
                <Text style={styles.featureIcon}>📈</Text>
                <Text style={styles.featureText}>Track your improvement</Text>
              </View>
              <View style={styles.feature}>
                <Text style={styles.featureIcon}>💰</Text>
                <Text style={styles.featureText}>Money-back guarantee</Text>
              </View>
              <View style={styles.feature}>
                <Text style={styles.featureIcon}>🔄</Text>
                <Text style={styles.featureText}>Cancel anytime</Text>
              </View>
            </View>

            <View style={styles.testimonialContainer}>
              <View style={styles.testimonialAvatar} />
              <Text style={styles.testimonialText}>"Priya got promoted after 2 months"</Text>
            </View>

            <Text style={styles.pricing}>Less than ₹50/day</Text>

            <TouchableOpacity 
              style={styles.getStartedButton}
              onPress={handleGetStarted}
            >
              <Text style={styles.getStartedButtonText}>Get Started</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity 
            style={styles.questionsButton}
            onPress={handleQuestionsAboutPlans}
          >
            <Text style={styles.questionsButtonText}>Questions about plans?</Text>
          </TouchableOpacity>
        </View>

        {/* Bottom Navigation */}
        <View style={styles.bottomNav}>
          <TouchableOpacity style={styles.navItem}>
            <Text style={styles.navIcon}>🏠</Text>
            <Text style={styles.navLabel}>Home</Text>
          </TouchableOpacity>
          <TouchableOpacity style={[styles.navItem, styles.activeNavItem]}>
            <Text style={styles.navIcon}>📖</Text>
            <Text style={styles.navLabel}>Practice</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
            <Text style={styles.navIcon}>📊</Text>
            <Text style={styles.navLabel}>Progress</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navItem}>
            <Text style={styles.navIcon}>👤</Text>
            <Text style={styles.navLabel}>Profile</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.lightGray,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
    backgroundColor: colors.white,
  },
  backButton: {
    marginRight: spacing.lg,
    padding: 5,
  },
  backText: {
    fontSize: typography.fontSize.xxxl,
    color: colors.text,
  },
  headerTitle: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.semibold,
    color: colors.text,
  },
  content: {
    padding: spacing.xl,
    gap: spacing.xl,
  },
  planCard: {
    backgroundColor: colors.white,
    borderRadius: borderRadius.lg,
    padding: spacing.xl,
    ...shadows.small,
  },
  paidPlanCard: {
    borderWidth: 2,
    borderColor: colors.secondary,
  },
  planHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  planType: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.bold,
    color: colors.success,
    backgroundColor: '#E8F5E8',
    paddingHorizontal: spacing.md,
    paddingVertical: 4,
    borderRadius: borderRadius.md,
  },
  paidPlanType: {
    fontSize: typography.fontSize.md,
    fontWeight: typography.fontWeight.bold,
    color: colors.warning,
    backgroundColor: '#FFF3E0',
    paddingHorizontal: spacing.md,
    paddingVertical: 4,
    borderRadius: borderRadius.md,
  },
  iconContainer: {
    width: 40,
    height: 40,
    backgroundColor: colors.border,
    borderRadius: borderRadius.sm,
    justifyContent: 'center',
    alignItems: 'center',
  },
  icon: {
    width: 20,
    height: 20,
    backgroundColor: colors.textLight,
    borderRadius: 4,
  },
  planTitle: {
    fontSize: typography.fontSize.xxl,
    fontWeight: typography.fontWeight.bold,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  paidPlanTitle: {
    fontSize: typography.fontSize.xxl,
    fontWeight: typography.fontWeight.bold,
    color: colors.text,
    marginBottom: spacing.sm,
  },
  planSubtitle: {
    fontSize: typography.fontSize.md,
    color: colors.textSecondary,
    marginBottom: spacing.md,
  },
  planDescription: {
    fontSize: typography.fontSize.md,
    color: colors.textSecondary,
    marginBottom: spacing.xl,
  },
  reserveButton: {
    backgroundColor: colors.success,
    borderRadius: borderRadius.round,
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  reserveButtonText: {
    color: colors.white,
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
  },
  featuresContainer: {
    gap: spacing.md,
    marginBottom: spacing.xl,
  },
  feature: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
  },
  featureIcon: {
    fontSize: typography.fontSize.lg,
  },
  featureText: {
    fontSize: typography.fontSize.md,
    color: colors.text,
  },
  testimonialContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  testimonialAvatar: {
    width: 32,
    height: 32,
    backgroundColor: colors.border,
    borderRadius: 16,
  },
  testimonialText: {
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
    fontStyle: 'italic',
  },
  pricing: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.bold,
    color: colors.text,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  getStartedButton: {
    backgroundColor: colors.secondary,
    borderRadius: borderRadius.round,
    paddingVertical: spacing.md,
    alignItems: 'center',
  },
  getStartedButtonText: {
    color: colors.text,
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
  },
  questionsButton: {
    alignItems: 'center',
    paddingVertical: spacing.md,
  },
  questionsButtonText: {
    fontSize: typography.fontSize.md,
    color: colors.textSecondary,
    textDecorationLine: 'underline',
  },
  bottomNav: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.xl,
    borderTopWidth: 1,
    borderTopColor: colors.border,
  },
  navItem: {
    flex: 1,
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  activeNavItem: {
    backgroundColor: '#F0F0F0',
    borderRadius: borderRadius.sm,
  },
  navIcon: {
    fontSize: typography.fontSize.xxl,
    marginBottom: 4,
  },
  navLabel: {
    fontSize: typography.fontSize.sm,
    color: colors.textSecondary,
  },
});

export default PlanSelectionScreen;