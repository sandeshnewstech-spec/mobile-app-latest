import { StyleSheet, Dimensions, Platform } from "react-native";
const { width } = Dimensions.get("window");

const CARD_WIDTH = (width - 60) / 2;
const COLORS = {
  primary: ["#FF416C", "#FF4B2B", "#FF0000"],
  secondary: ["#FF6B6B", "#FF8E8E", "#FFA5A5"],
  background: ["#FFFFFF", "#FFF5F5", "#FFE8E8"],
  cardGradient: ["#FFFFFF", "#FDFDFD", "#FAFAFA"],
  cardSelectedGradient: ["#FF416C", "#FF4B2B", "#FF0000"],
  buttonGradient: ["#FF416C", "#FF4B2B", "#FF0000"],
  textPrimary: "#1F2937",
  textSecondary: "#6B7280", 
  textLight: "#FFFFFF",
  border: "#F3F4F6",
  shadow: "rgba(255, 65, 108, 0.15)"
};

export default StyleSheet.create({
  container: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'ios' ? 60 : 40,
  },

  /* HEADER STYLES */
  header: {
    marginBottom: 25,
  },

  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 20,
    shadowColor: COLORS.primary[0],
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 10,
  },

  headerTextContainer: {
    marginBottom: 20,
  },

  title: {
    fontSize: 34,
    fontWeight: "900",
    color: COLORS.textPrimary,
    marginBottom: 8,
    letterSpacing: -0.8,
    textShadowColor: 'rgba(0, 0, 0, 0.05)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },

  subtitle: {
    fontSize: 16,
    color: COLORS.textSecondary,
    lineHeight: 22,
    fontWeight: "500",
  },

  progressContainer: {
    marginTop: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(255, 65, 108, 0.1)',
  },

  progressBar: {
    height: 8,
    backgroundColor: "#F8D7DA",
    borderRadius: 4,
    overflow: "hidden",
    marginBottom: 8,
  },

  progressFill: {
    height: "100%",
    width: "66%",
    borderRadius: 4,
  },

  progressText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: "600",
    textAlign: "center",
  },

  /* SELECTION INFO */
  selectionInfoContainer: {
    backgroundColor: "rgba(255, 65, 108, 0.1)",
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "rgba(255, 65, 108, 0.2)",
    marginBottom: 20,
    alignItems: "center",
  },

  selectionInfoText: {
    fontSize: 15,
    color: COLORS.textPrimary,
    fontWeight: "600",
    textAlign: "center",
  },

  selectionSubText: {
    fontSize: 13,
    color: COLORS.textSecondary,
    fontWeight: "500",
    textAlign: "center",
    marginTop: 4,
  },

  /* LIST STYLES */
  listContent: {
    paddingBottom: 140,
  },

  columnWrapper: {
    justifyContent: "space-between",
    marginBottom: 16,
  },

  /* CARD STYLES */
  cardShadow: {
    shadowColor: COLORS.shadow,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 15,
    elevation: 5,
  },

  card: {
    width: CARD_WIDTH,
    height: CARD_WIDTH * 0.85,
    borderRadius: 16,
    padding: 16,
    borderWidth: 2,
    borderColor: "rgba(255, 255, 255, 0.9)",
    overflow: "hidden",
  },

  cardSelected: {
    borderColor: "rgba(255, 255, 255, 0.3)",
    shadowColor: COLORS.primary[0],
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 12,
  },

  cardContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },

  iconWrapper: {
    width: 52,
    height: 52,
    borderRadius: 26,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
    backgroundColor: "rgba(255, 65, 108, 0.1)",
  },

  iconWrapperSelected: {
    backgroundColor: "rgba(255, 255, 255, 0.2)",
  },

  categoryName: {
    fontSize: 13,
    fontWeight: "700",
    color: COLORS.textSecondary,
    textAlign: "center",
    letterSpacing: 0.2,
  },

  textSelected: {
    color: COLORS.textLight,
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },

  selectionBadge: {
    position: "absolute",
    top: 10,
    right: 10,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 3,
  },

  selectionBadgeText: {
    color: COLORS.primary[0],
    fontSize: 12,
    fontWeight: "800",
  },

  glowEffect: {
    position: "absolute",
    top: -12,
    right: -12,
    width: 35,
    height: 35,
    borderRadius: 18,
    backgroundColor: "rgba(255, 255, 255, 0.25)",
  },

  /* BUTTON STYLES */
  buttonContainer: {
    position: "absolute",
    bottom: 30,
    left: 20,
    right: 20,
    shadowColor: COLORS.primary[0],
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.4,
    shadowRadius: 20,
    elevation: 10,
  },

  button: {
    borderRadius: 14,
    overflow: "hidden",
    borderWidth: 2,
    borderColor: "rgba(255, 255, 255, 0.3)",
  },

  buttonGradient: {
    paddingVertical: 16,
    paddingHorizontal: 24,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },

  buttonDisabled: {
    opacity: 0.6,
  },

  buttonText: {
    color: COLORS.textLight,
    fontSize: 17,
    fontWeight: "700",
    letterSpacing: 0.5,
  },

  buttonIcon: {
    marginLeft: 8,
  },
});