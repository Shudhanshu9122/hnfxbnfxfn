import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { colors, spacing, borderRadius, typography } from '../styles/theme';

const PricingScreen = ({ navigation }) => {
  const [selectedPlan, setSelectedPlan] = useState('3-month');

  const handleClose = () => {
    navigation.goBack();
  };

  const handlePlanSelect = (planId) => {
    setSelectedPlan(planId);
  };

  const handleContinue = () => {
    console.log('Continue with plan:', selectedPlan);
    // Handle subscription flow
  };

  const plans = [
    {
      id: 'monthly',
      duration: 'Monthly',
      subtitle: 'Perfect to start',
      price: '₹1,500',
      milestone: 'Month 1: Build confidence',
      popular: false,
    },
    {
      id: '3-month',
      duration: '3-Month',
      subtitle: 'Save ₹900 + see real results',
      price: '₹3,600',
      milestone: 'Month 3: Speak fluently',
      popular: true,
    },
    {
      id: '6-month',
      duration: '6-Month',
      subtitle: 'Best value + guaranteed improvement',
      price: '₹6,000',
      milestone: 'Month 6: Lead meetings',
      popular: false,
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView}>
        <View style={styles.header}>
          <TouchableOpacity onPress={handleClose} style={styles.closeButton}>
            <Text style={styles.closeText}>×</Text>
          </TouchableOpacity>
          <Text style={styles.stepIndicator}>Step 2 of 3</Text>
        </View>

        <View style={styles.content}>
          <Text style={styles.title}>Invest in Your English Confidence</Text>
          <Text style={styles.subtitle}>
            ₹1,500/month = ₹50/day{'\n'}
            Less than your daily coffee for fluent English
          </Text>

          <View style={styles.plansContainer}>
            {plans.map((plan) => (
              <TouchableOpacity
                key={plan.id}
                style={[
                  styles.planCard,
                  selectedPlan === plan.id && styles.selectedPlanCard,
                  plan.popular && styles.popularPlanCard,
                ]}
                onPress={() => handlePlanSelect(plan.id)}
              >
                {plan.popular && (
                  <View style={styles.popularBadge}>
                    <Text style={styles.popularBadgeText}>MOST POPULAR</Text>
                  </View>
                )}
                
                <View style={styles.planHeader}>
                  <View style={styles.planInfo}>
                    {selectedPlan === plan.id && (
                      <View style={styles.checkmark}>
                        <Text style={styles.checkmarkText}>✓</Text>
                      </View>
                    )}
                    <View>
                      <Text style={styles.planDuration}>{plan.duration}</Text>
                      <Text style={styles.planSubtitle}>{plan.subtitle}</Text>
                    </View>
                  </View>
                  <Text style={styles.planPrice}>{plan.price}</Text>
                </View>

                <View style={styles.milestoneContainer}>
                  <Text style={styles.milestoneText}>{plan.milestone}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>

          <TouchableOpacity 
            style={styles.continueButton}
            onPress={handleContinue}
          >
            <Text style={styles.continueButtonText}>Continue</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.white,
  },
  scrollView: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.xl,
    paddingVertical: spacing.lg,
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
  stepIndicator: {
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
    color: colors.text,
  },
  content: {
    padding: spacing.xl,
  },
  title: {
    fontSize: typography.fontSize.xxxl,
    fontWeight: typography.fontWeight.bold,
    textAlign: 'center',
    marginBottom: spacing.lg,
    color: colors.text,
  },
  subtitle: {
    fontSize: typography.fontSize.lg,
    textAlign: 'center',
    marginBottom: spacing.xxxl,
    color: colors.textSecondary,
    lineHeight: 22,
  },
  plansContainer: {
    gap: spacing.lg,
    marginBottom: spacing.xxxl,
  },
  planCard: {
    borderWidth: 1,
    borderColor: colors.border,
    borderRadius: borderRadius.lg,
    padding: spacing.xl,
    position: 'relative',
  },
  selectedPlanCard: {
    borderColor: colors.secondary,
    borderWidth: 2,
  },
  popularPlanCard: {
    borderColor: colors.secondary,
    borderWidth: 2,
  },
  popularBadge: {
    position: 'absolute',
    top: -10,
    left: '50%',
    transform: [{ translateX: -50 }],
    backgroundColor: colors.secondary,
    paddingHorizontal: spacing.md,
    paddingVertical: 4,
    borderRadius: borderRadius.md,
  },
  popularBadgeText: {
    fontSize: typography.fontSize.xs,
    fontWeight: typography.fontWeight.bold,
    color: colors.text,
  },
  planHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.lg,
  },
  planInfo: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing.md,
    flex: 1,
  },
  checkmark: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.secondary,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 2,
  },
  checkmarkText: {
    fontSize: typography.fontSize.sm,
    color: colors.text,
    fontWeight: typography.fontWeight.bold,
  },
  planDuration: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: colors.text,
    marginBottom: 4,
  },
  planSubtitle: {
    fontSize: typography.fontSize.md,
    color: colors.textSecondary,
  },
  planPrice: {
    fontSize: typography.fontSize.xl,
    fontWeight: typography.fontWeight.bold,
    color: colors.text,
  },
  milestoneContainer: {
    backgroundColor: colors.lightGray,
    borderRadius: borderRadius.sm,
    padding: spacing.md,
  },
  milestoneText: {
    fontSize: typography.fontSize.md,
    color: colors.textSecondary,
    textAlign: 'center',
  },
  continueButton: {
    backgroundColor: colors.secondary,
    borderRadius: borderRadius.round,
    paddingVertical: spacing.lg,
    alignItems: 'center',
    marginTop: spacing.xl,
  },
  continueButtonText: {
    color: colors.text,
    fontSize: typography.fontSize.lg,
    fontWeight: typography.fontWeight.semibold,
  },
});

export default PricingScreen;