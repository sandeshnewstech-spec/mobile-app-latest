import { StyleSheet, Dimensions, Platform } from "react-native";
const { width, height } = Dimensions.get("window");

const COLORS = {
  // Modern gradient palette
  primary: ["#667EEA", "#764BA2"], // Purple to blue
  secondary: ["#FF6B6B", "#FF8E53"], // Coral to orange
  accent: ["#4ECDC4", "#44A08D"], // Teal gradient
  background: ["#FFFFFF", "#F8FAFF"], // White to light blue
  cardGradient: ["#FFFFFF", "#FDFDFD"],
  cardSelectedGradient: ["#667EEA", "#764BA2"],
  textPrimary: "#2D3748",
  textSecondary: "#718096", 
  textLight: "#FFFFFF",
  border: "#E2E8F0",
  shadow: "rgba(102, 126, 234, 0.15)",
  liveRed: "#FF4757",
  breakingNews: "#FF6B6B",
  success: "#2ED573"
};

export default StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.background[0],
  },

  /* MODERN HEADER STYLES */
  header: {
    backgroundColor: COLORS.background[0],
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
    paddingHorizontal: 20,
    paddingBottom: 15,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
    shadowColor: COLORS.primary[0],
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.1,
    shadowRadius: 20,
    elevation: 8,
  },

  headerGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 200,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },

  headerTop: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
    zIndex: 1,
  },

  logoContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  logoImage: {
    width: 140,
    height: 45,
    resizeMode: 'contain',
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },

  headerIcons: {
    flexDirection: "row",
    alignItems: "center",
  },

  iconButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    marginLeft: 10,
    shadowColor: COLORS.primary[0],
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
  },

  notificationBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    backgroundColor: COLORS.liveRed,
    width: 8,
    height: 8,
    borderRadius: 4,
  },

  profileImage: {
    width: 44,
    height: 44,
    borderRadius: 22,
    borderWidth: 2,
    borderColor: COLORS.primary[0],
    shadowColor: COLORS.primary[0],
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
  },

  /* MODERN SEARCH BAR */
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    borderRadius: 16,
    paddingHorizontal: 18,
    paddingVertical: 14,
    marginBottom: 15,
    shadowColor: COLORS.primary[0],
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.8)",
  },

  searchInput: {
    flex: 1,
    fontSize: 16,
    color: COLORS.textPrimary,
    marginLeft: 12,
    fontWeight: "500",
  },

  /* LOCATION TAB */
  locationTab: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(102, 126, 234, 0.1)",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
    alignSelf: 'flex-start',
    borderWidth: 1,
    borderColor: "rgba(102, 126, 234, 0.2)",
  },

  locationText: {
    fontSize: 14,
    color: COLORS.primary[0],
    fontWeight: "600",
    marginLeft: 6,
  },

  /* SECTION HEADER */
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    marginTop: 25,
    marginBottom: 18,
  },

  sectionTitle: {
    fontSize: 24,
    fontWeight: "800",
    color: COLORS.textPrimary,
    letterSpacing: -0.8,
  },

  seeAllButton: {
    backgroundColor: "rgba(102, 126, 234, 0.1)",
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "rgba(102, 126, 234, 0.2)",
  },

  seeAllText: {
    fontSize: 14,
    color: COLORS.primary[0],
    fontWeight: "700",
  },

  /* LIVE TV SECTION */
  liveTVContainer: {
    marginHorizontal: 20,
    borderRadius: 20,
    overflow: "hidden",
    height: 220,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
    elevation: 12,
  },

  liveTVContent: {
    flex: 1,
    justifyContent: "flex-end",
    padding: 20,
  },

  liveBadge: {
    position: "absolute",
    top: 15,
    left: 15,
    backgroundColor: COLORS.liveRed,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: 15,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },

  liveDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: COLORS.textLight,
    marginRight: 6,
  },

  liveText: {
    color: COLORS.textLight,
    fontSize: 12,
    fontWeight: "800",
  },

  videoTitle: {
    fontSize: 20,
    fontWeight: "800",
    color: COLORS.textLight,
    marginBottom: 6,
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 4,
    lineHeight: 24,
  },

  videoSubtitle: {
    fontSize: 14,
    color: 'rgba(255, 255, 255, 0.9)',
    textShadowColor: 'rgba(0, 0, 0, 0.6)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
    fontWeight: "600",
  },

  /* TOP STORIES SECTION */
  topStoriesContainer: {
    marginTop: 30,
  },

  storyCard: {
    backgroundColor: COLORS.cardGradient[0],
    borderRadius: 18,
    padding: 18,
    marginHorizontal: 20,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },

  storyHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
    marginBottom: 12,
  },

  storyNumber: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: COLORS.primary[0],
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 4,
  },

  numberText: {
    color: COLORS.textLight,
    fontSize: 13,
    fontWeight: "900",
  },

  storyTitle: {
    flex: 1,
    fontSize: 17,
    fontWeight: "800",
    color: COLORS.textPrimary,
    marginLeft: 14,
    lineHeight: 22,
  },

  storyImage: {
    width: '100%',
    height: 160,
    borderRadius: 12,
    marginBottom: 12,
  },

  storyDescription: {
    fontSize: 14,
    color: COLORS.textSecondary,
    lineHeight: 20,
    marginBottom: 12,
    fontWeight: "500",
  },

  storyFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  storyCategory: {
    fontSize: 12,
    fontWeight: "800",
    backgroundColor: "rgba(102, 126, 234, 0.1)",
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    overflow: 'hidden',
  },

  storyTime: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontWeight: "600",
  },

  /* WEB STORIES SECTION */
  horizontalSection: {
    marginTop: 30,
  },

  webStoriesContainer: {
    paddingLeft: 20,
    marginTop: 12,
  },

  webStoryCard: {
    width: 130,
    marginRight: 15,
    borderRadius: 16,
    overflow: "hidden",
    backgroundColor: COLORS.cardGradient[0],
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },

  webStoryImage: {
    width: 130,
    height: 180,
  },

  webStoryOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: 14,
  },

  webStoryTitle: {
    fontSize: 13,
    fontWeight: "800",
    color: COLORS.textLight,
    lineHeight: 16,
    textShadowColor: 'rgba(0, 0, 0, 0.8)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },

  /* GALLERY SECTION */
  galleryContainer: {
    paddingLeft: 20,
    marginTop: 12,
  },

  galleryCard: {
    width: 160,
    marginRight: 15,
    borderRadius: 16,
    overflow: "hidden",
    backgroundColor: COLORS.cardGradient[0],
    borderWidth: 1,
    borderColor: COLORS.border,
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 5,
  },

  galleryImage: {
    width: 160,
    height: 120,
  },

  galleryContent: {
    padding: 12,
  },

  galleryTitle: {
    fontSize: 14,
    fontWeight: "800",
    color: COLORS.textPrimary,
    marginBottom: 4,
  },

  galleryCount: {
    fontSize: 12,
    color: COLORS.textSecondary,
    fontWeight: "600",
  },

  /* BREAKING NEWS BANNER */
  breakingNewsBanner: {
    marginHorizontal: 20,
    borderRadius: 15,
    overflow: "hidden",
    marginTop: 10,
    shadowColor: COLORS.liveRed,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 8,
  },

  breakingNewsContent: {
    paddingVertical: 12,
    paddingHorizontal: 20,
    flexDirection: "row",
    alignItems: "center",
  },

  breakingText: {
    color: COLORS.textLight,
    fontSize: 14,
    fontWeight: "800",
    marginLeft: 10,
    flex: 1,
    textShadowColor: 'rgba(0, 0, 0, 0.3)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },

  /* CONTENT CONTAINER */
  contentContainer: {
    paddingBottom: 120,
  },

  /* GRADIENT TEXT */
  gradientText: {
    fontWeight: "900",
  },
});