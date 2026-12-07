import { ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { BottomTabInset } from '@/constants/theme';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'left', 'right']}>
      {/* Campus Header */}
      <View style={styles.header}>
        <View style={styles.headerTopRow}>
          <View style={styles.brandBlock}>
            <Text style={styles.appName}>CampusStore</Text>
            <Text style={styles.tagline}>Ready for your next class</Text>
          </View>

          <View style={styles.campusBadge}>
            <Text style={styles.campusBadgeText}>CAMPUS</Text>
          </View>
        </View>

        <View style={styles.locationRow}>
          <Text style={styles.locationIcon}>📍</Text>
          <View style={styles.locationDetails}>
            <Text style={styles.locationLabel}>Campus Hub</Text>
            <Text style={styles.locationText}>
              North Quad · Main Academic Block & Hostels
            </Text>
          </View>
        </View>
      </View>

      {/* Main Content Area */}
      <View style={styles.mainContent}>
        {/* Search Section (uncontrolled for Assignment 1) */}
        <View style={styles.searchSection}>
          <View style={styles.searchBox}>
            <Text style={styles.searchIcon}>🔍</Text>
            <TextInput
              style={styles.searchInput}
              placeholder="Search notebooks, pens, snacks, bottles..."
              placeholderTextColor="#627D98"
              accessibilityLabel="Search campus essentials"
              returnKeyType="search"
            />
          </View>
        </View>

        {/* Scrollable Home Body */}
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}>
          <View style={styles.categorySectionCard}>
            <View style={styles.sectionHeaderRow}>
              <Text style={styles.sectionTitle}>Shop by Category</Text>
              <View style={styles.statusPill}>
                <Text style={styles.statusPillText}>Catalog</Text>
              </View>
            </View>

            <Text style={styles.sectionIntro}>
              Browse everyday campus essentials built for lectures, lab sessions,
              late-night study blocks, and hostel living. Explore stationery,
              study gear, quick snacks, reusable bottles, and room basics in one
              place.
            </Text>
          </View>

          <View style={styles.infoCard}>
            <Text style={styles.infoCardTitle}>What You Can Browse</Text>

            <View style={styles.highlightRow}>
              <Text style={styles.highlightEmoji}>📓</Text>
              <View style={styles.highlightTextGroup}>
                <Text style={styles.highlightHeading}>Stationery & Notes</Text>
                <Text style={styles.highlightSubtext}>
                  Spiral notebooks, gel pens, highlighters, and lab records.
                </Text>
              </View>
            </View>

            <View style={styles.highlightRow}>
              <Text style={styles.highlightEmoji}>🥤</Text>
              <View style={styles.highlightTextGroup}>
                <Text style={styles.highlightHeading}>Snacks & Hydration</Text>
                <Text style={styles.highlightSubtext}>
                  Insulated flasks, energy bars, coffee sachets, and study fuel.
                </Text>
              </View>
            </View>

            <View style={[styles.highlightRow, styles.highlightRowLast]}>
              <Text style={styles.highlightEmoji}>🎧</Text>
              <View style={styles.highlightTextGroup}>
                <Text style={styles.highlightHeading}>Study & Hostel Gear</Text>
                <Text style={styles.highlightSubtext}>
                  Desk lamps, cable organizers, and everyday dorm essentials.
                </Text>
              </View>
            </View>
          </View>

          <View style={styles.footerBanner}>
            <Text style={styles.footerBannerTitle}>CampusStore · Milestone 1</Text>
            <Text style={styles.footerBannerText}>
              Interactive search and category cards arrive in the next milestone.
            </Text>
          </View>
        </ScrollView>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#1E3A5F',
  },
  header: {
    backgroundColor: '#1E3A5F',
    paddingHorizontal: 18,
    paddingTop: 12,
    paddingBottom: 18,
    gap: 14,
  },
  headerTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brandBlock: {
    flex: 1,
    paddingRight: 12,
  },
  appName: {
    fontSize: 26,
    fontWeight: '800',
    color: '#FFFFFF',
    letterSpacing: 0.3,
  },
  tagline: {
    marginTop: 2,
    fontSize: 14,
    fontWeight: '500',
    color: '#FDE68A',
  },
  campusBadge: {
    backgroundColor: '#2B4C7E',
    borderWidth: 1,
    borderColor: '#486581',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  campusBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#F8FAFC',
    letterSpacing: 0.8,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#162D4C',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 12,
    gap: 10,
  },
  locationIcon: {
    fontSize: 16,
  },
  locationDetails: {
    flex: 1,
  },
  locationLabel: {
    fontSize: 11,
    fontWeight: '600',
    color: '#BCCCDC',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
  },
  locationText: {
    marginTop: 2,
    fontSize: 13,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  mainContent: {
    flex: 1,
    backgroundColor: '#F4F7FA',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    overflow: 'hidden',
  },
  searchSection: {
    paddingHorizontal: 18,
    paddingTop: 16,
    paddingBottom: 12,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#E2E8F0',
  },
  searchBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F4F8',
    borderWidth: 1,
    borderColor: '#D9E2EC',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    gap: 10,
  },
  searchIcon: {
    fontSize: 16,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#102A43',
    paddingVertical: 0,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: 18,
    paddingBottom: BottomTabInset + 24,
    gap: 16,
  },
  categorySectionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#102A43',
  },
  statusPill: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  statusPillText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#92400E',
  },
  sectionIntro: {
    fontSize: 14,
    lineHeight: 21,
    color: '#486581',
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  infoCardTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#102A43',
    marginBottom: 14,
  },
  highlightRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    paddingBottom: 12,
    marginBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F4F8',
  },
  highlightRowLast: {
    paddingBottom: 0,
    marginBottom: 0,
    borderBottomWidth: 0,
  },
  highlightEmoji: {
    fontSize: 20,
    marginTop: 2,
  },
  highlightTextGroup: {
    flex: 1,
  },
  highlightHeading: {
    fontSize: 15,
    fontWeight: '600',
    color: '#102A43',
  },
  highlightSubtext: {
    marginTop: 2,
    fontSize: 13,
    lineHeight: 19,
    color: '#486581',
  },
  footerBanner: {
    backgroundColor: '#E6F0FA',
    borderRadius: 14,
    padding: 16,
    borderWidth: 1,
    borderColor: '#BCCCDC',
  },
  footerBannerTitle: {
    fontSize: 14,
    fontWeight: '700',
    color: '#1E3A5F',
  },
  footerBannerText: {
    marginTop: 4,
    fontSize: 13,
    lineHeight: 18,
    color: '#334E68',
  },
});
