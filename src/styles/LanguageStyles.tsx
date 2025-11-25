import { StyleSheet, Dimensions, Platform } from "react-native";
const { width, height } = Dimensions.get("window");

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
    marginBottom: 30,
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
    marginBottom: 25,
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
    marginTop: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.8)',
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: 'rgba(255, 65, 108, 0.1)',
  },

  progressBar: {
    height: 8,
    backgroundColor: "#F8D7DA",
    borderRadius: 4,
    overflow: "hidden",
    marginBottom: 10,
  },

  progressFill: {
    height: "100%",
    width: "33%",
    borderRadius: 4,
  },

  progressText: {
    fontSize: 14,
    color: COLORS.textSecondary,
    fontWeight: "600",
    textAlign: "center",
  },

  /* LIST STYLES */
  listContent: {
    paddingBottom: 140,
  },

  columnWrapper: {
    justifyContent: "space-between",
    marginBottom: 18,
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
    height: CARD_WIDTH * 0.9,
    borderRadius: 18,
    padding: 18,
    borderWidth: 2,
    borderColor: "rgba(255, 255, 255, 0.9)",
    overflow: "hidden",
  },

  cardSelected: {
    borderColor: "rgba(255, 255, 255, 0.3)",
    shadowColor: COLORS.primary[0],
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.4,
    shadowRadius: 25,
    elevation: 15,
    transform: [{ scale: 1.02 }],
  },

  cardContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
  },

  code: {
    fontSize: 28,
    fontWeight: "900",
    color: COLORS.textPrimary,
    marginBottom: 8,
    textShadowColor: 'rgba(0, 0, 0, 0.05)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 1,
  },

  name: {
    fontSize: 14,
    fontWeight: "700",
    color: COLORS.textSecondary,
    textAlign: "center",
    letterSpacing: 0.3,
  },

  textSelected: {
    color: COLORS.textLight,
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 3,
  },

  selectedIndicator: {
    position: "absolute",
    top: 12,
    right: 12,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.2,
    shadowRadius: 5,
    elevation: 4,
  },

  checkIcon: {
    color: COLORS.primary[0],
    fontWeight: "bold",
  },

  glowEffect: {
    position: "absolute",
    top: -15,
    right: -15,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(255, 255, 255, 0.3)",
    opacity: 0.8,
  },

  /* BUTTON STYLES */
  buttonContainer: {
    position: "absolute",
    bottom: 35,
    left: 20,
    right: 20,
    shadowColor: COLORS.primary[0],
    shadowOffset: { width: 0, height: 12 },
    shadowOpacity: 0.5,
    shadowRadius: 25,
    elevation: 12,
  },

  button: {
    borderRadius: 16,
    overflow: "hidden",
    borderWidth: 2,
    borderColor: "rgba(255, 255, 255, 0.3)",
  },

  buttonGradient: {
    paddingVertical: 18,
    paddingHorizontal: 28,
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },

  buttonText: {
    color: COLORS.textLight,
    fontSize: 18,
    fontWeight: "800",
    letterSpacing: 0.8,
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },

  buttonIcon: {
    marginLeft: 10,
    textShadowColor: 'rgba(0, 0, 0, 0.2)',
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
});