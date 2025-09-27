import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../styles/theme';

// Welcome Screen Illustration
export const WelcomeIllustration = () => {
  return (
    <View style={styles.welcomeContainer}>
      <View style={styles.welcomeBackground}>
        <View style={styles.person1}>
          <View style={styles.speechBubble}>
            <Text style={styles.bubbleText}>...</Text>
          </View>
        </View>
        <View style={styles.person2}>
          <View style={styles.speechBubble}>
            <Text style={styles.bubbleText}>...</Text>
          </View>
        </View>
        <View style={styles.person3} />
      </View>
    </View>
  );
};

// Profile Setup Illustration
export const ProfileIllustration = () => {
  return (
    <View style={styles.profileContainer}>
      <View style={styles.profileBackground}>
        <View style={styles.plantPot}>
          <View style={styles.plant} />
        </View>
        <View style={styles.decorativeShapes}>
          <View style={styles.shape1} />
          <View style={styles.shape2} />
          <View style={styles.shape3} />
        </View>
      </View>
    </View>
  );
};

// Safe Space Illustration
export const SafeSpaceIllustration = () => {
  return (
    <View style={styles.safeSpaceContainer}>
      <View style={styles.safeSpaceBackground}>
        <View style={styles.practiceGroup}>
          <View style={styles.mentor}>
            <View style={[styles.speechBubble, styles.mentorBubble]}>
              <Text style={styles.bubbleText}>I'm nervous...</Text>
            </View>
          </View>
          <View style={styles.studentContainer}>
            <View style={styles.student1} />
            <View style={styles.student2} />
          </View>
          <View style={styles.student3}>
            <View style={[styles.speechBubble, styles.studentBubble]}>
              <Text style={styles.bubbleText}>Am I speaking right?</Text>
            </View>
          </View>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  // Welcome Illustration
  welcomeContainer: {
    width: '100%',
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
  },
  welcomeBackground: {
    width: '90%',
    height: '100%',
    backgroundColor: '#FFD4A3',
    borderRadius: 20,
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  person1: {
    width: 60,
    height: 80,
    backgroundColor: colors.primary,
    borderRadius: 30,
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingTop: 10,
  },
  person2: {
    width: 60,
    height: 80,
    backgroundColor: colors.warning,
    borderRadius: 30,
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingTop: 10,
  },
  person3: {
    width: 60,
    height: 80,
    backgroundColor: '#BD10E0',
    borderRadius: 30,
  },

  // Profile Illustration
  profileContainer: {
    height: 200,
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileBackground: {
    width: 120,
    height: 150,
    backgroundColor: colors.lightGray,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  plantPot: {
    width: 60,
    height: 80,
    backgroundColor: '#D4A574',
    borderRadius: 5,
    justifyContent: 'flex-start',
    alignItems: 'center',
    paddingTop: 10,
  },
  plant: {
    width: 40,
    height: 30,
    backgroundColor: '#4A7C59',
    borderRadius: 20,
  },
  decorativeShapes: {
    position: 'absolute',
    width: '100%',
    height: '100%',
  },
  shape1: {
    position: 'absolute',
    top: 20,
    left: 20,
    width: 25,
    height: 25,
    backgroundColor: '#FFD4A3',
    borderRadius: 5,
  },
  shape2: {
    position: 'absolute',
    bottom: 40,
    right: 20,
    width: 20,
    height: 20,
    backgroundColor: colors.warning,
    borderRadius: 10,
  },
  shape3: {
    position: 'absolute',
    bottom: 20,
    left: 10,
    width: 15,
    height: 8,
    backgroundColor: '#E8B44A',
    borderRadius: 4,
  },

  // Safe Space Illustration
  safeSpaceContainer: {
    height: 250,
    justifyContent: 'center',
    alignItems: 'center',
  },
  safeSpaceBackground: {
    width: '100%',
    height: '100%',
    backgroundColor: colors.accent,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  practiceGroup: {
    width: '100%',
    height: '100%',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  mentor: {
    width: 80,
    height: 80,
    backgroundColor: '#4A7C59',
    borderRadius: 40,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  studentContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
  },
  student1: {
    width: 60,
    height: 60,
    backgroundColor: '#2E7D32',
    borderRadius: 30,
  },
  student2: {
    width: 50,
    height: 50,
    backgroundColor: '#388E3C',
    borderRadius: 25,
  },
  student3: {
    width: 70,
    height: 70,
    backgroundColor: '#43A047',
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },

  // Common Speech Bubble Styles
  speechBubble: {
    position: 'absolute',
    backgroundColor: colors.white,
    borderRadius: 8,
    padding: 8,
    minWidth: 80,
  },
  mentorBubble: {
    top: -35,
  },
  studentBubble: {
    top: -35,
    minWidth: 100,
  },
  bubbleText: {
    fontSize: 10,
    color: colors.textSecondary,
    textAlign: 'center',
  },
});

export default {
  WelcomeIllustration,
  ProfileIllustration,
  SafeSpaceIllustration,
};