import React, { useState, useRef } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Animated,
  Easing,
  Dimensions,
  StatusBar
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../App";
import styles from "../styles/InterestStyles";

type Props = NativeStackScreenProps<RootStackParamList, "Interest">;

const { width, height } = Dimensions.get("window");

const categories = [
  { name: "Entertainment", icon: "movie-open" },
  { name: "Sports", icon: "soccer" },
  { name: "World", icon: "earth" },
  { name: "India", icon: "flag" },
  { name: "Crime", icon: "police-badge" },
  { name: "Stock Market", icon: "chart-line" },
  { name: "Health", icon: "heart-pulse" },
  { name: "Technology", icon: "laptop" },
  { name: "Business", icon: "briefcase" },
  { name: "Politics", icon: "account-tie" },
  { name: "Education", icon: "school" },
  { name: "Science", icon: "atom" },
];

// Enhanced red gradient palette
const COLORS = {
  primary: ["#FF416C", "#FF4B2B", "#FF0000"],
  secondary: ["#FF6B6B", "#FF8E8E", "#FFA5A5"],
  background: ["#FFFFFF", "#FFF5F5", "#FFE8E8"],
  cardGradient: ["#FFFFFF", "#FDFDFD", "#FAFAFA"],
  cardSelectedGradient: ["#FF416C", "#FF4B2B", "#FF0000"],
  buttonGradient: ["#FF416C", "#FF4B2B", "#FF0000"],
  textPrimary: "#1F2937",
  textSecondary: "#6B7280", 
  textLight: "#FFFFFF"
};

export default function InterestScreen({ navigation }: Props) {
  const [selected, setSelected] = useState<string[]>([]);
  const scaleAnim = useRef(new Animated.Value(1)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  React.useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 600,
      useNativeDriver: true,
      easing: Easing.out(Easing.cubic)
    }).start();
  }, []);

  const animateSelect = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 1.05,
        duration: 100,
        useNativeDriver: true,
        easing: Easing.out(Easing.back(1.2))
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
        easing: Easing.in(Easing.cubic)
      }),
    ]).start();
  };

  const toggleSelect = (item: string) => {
    if (selected.includes(item)) {
      setSelected(selected.filter((i) => i !== item));
    } else {
      setSelected([...selected, item]);
      animateSelect();
    }
  };

  const getSelectionOrder = (itemName: string) => {
    const index = selected.indexOf(itemName);
    return index !== -1 ? index + 1 : null;
  };

  const renderCategoryCard = ({ item }: { item: { name: string; icon: string } }) => {
    const isSelected = selected.includes(item.name);
    const selectionOrder = getSelectionOrder(item.name);

    return (
      <Animated.View 
        style={[
          { transform: [{ scale: isSelected ? scaleAnim : 1 }] },
          { opacity: fadeAnim }
        ]}
      >
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => toggleSelect(item.name)}
          style={styles.cardShadow}
        >
          {isSelected ? (
            <LinearGradient
              colors={COLORS.cardSelectedGradient}
              style={[styles.card, styles.cardSelected]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <View style={styles.cardContent}>
                <View style={[styles.iconWrapper, styles.iconWrapperSelected]}>
                  <Icon
                    name={item.icon}
                    size={26}
                    color={COLORS.textLight}
                  />
                </View>
                <Text style={[styles.categoryName, styles.textSelected]}>
                  {item.name}
                </Text>
                
                {/* Selection Order Badge */}
                {selectionOrder && (
                  <View style={styles.selectionBadge}>
                    <Text style={styles.selectionBadgeText}>
                      {selectionOrder}
                    </Text>
                  </View>
                )}
                
                <View style={styles.glowEffect} />
              </View>
            </LinearGradient>
          ) : (
            <LinearGradient
              colors={COLORS.cardGradient}
              style={styles.card}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <View style={styles.cardContent}>
                <View style={styles.iconWrapper}>
                  <Icon
                    name={item.icon}
                    size={26}
                    color={COLORS.primary[0]}
                  />
                </View>
                <Text style={styles.categoryName}>
                  {item.name}
                </Text>
              </View>
            </LinearGradient>
          )}
        </TouchableOpacity>
      </Animated.View>
    );
  };

  const getButtonText = () => {
    if (selected.length < 3) {
      return `Select ${3 - selected.length} more to continue`;
    }
    return `Continue with ${selected.length} interests`;
  };

  return (
    <LinearGradient
      colors={COLORS.background}
      style={styles.container}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
    >
      <StatusBar backgroundColor={COLORS.background[0]} barStyle="dark-content" />
      
      {/* HEADER SECTION */}
      <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
        <LinearGradient
          colors={COLORS.primary}
          style={styles.iconContainer}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
        >
          <Icon name="heart" size={24} color={COLORS.textLight} />
        </LinearGradient>
        
        <View style={styles.headerTextContainer}>
          <Text style={styles.title}>Choose Your Interests</Text>
          <Text style={styles.subtitle}>
            Select at least 3 categories to personalize your experience
          </Text>
        </View>
        
        <View style={styles.progressContainer}>
          <View style={styles.progressBar}>
            <LinearGradient
              colors={COLORS.primary}
              style={styles.progressFill}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            />
          </View>
          <Text style={styles.progressText}>Step 2 of 3 • Interest Selection</Text>
        </View>
      </Animated.View>

      {/* SELECTION INFO */}
      <View style={styles.selectionInfoContainer}>
        <Text style={styles.selectionInfoText}>
          {selected.length > 0 
            ? `You've selected ${selected.length} categories`
            : "Select your interests"
          }
        </Text>
        <Text style={styles.selectionSubText}>
          {selected.length < 3 
            ? `Minimum ${3 - selected.length} more required`
            : "Great! You can select more if you want"
          }
        </Text>
      </View>

      {/* CATEGORIES GRID */}
      <FlatList
        data={categories}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        keyExtractor={(item) => item.name}
        renderItem={renderCategoryCard}
      />

      {/* FLOATING ACTION BUTTON */}
      <Animated.View style={[styles.buttonContainer, { opacity: fadeAnim }]}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("Location")}
          activeOpacity={0.9}
          disabled={selected.length < 3}
        >
          <LinearGradient
            colors={selected.length >= 3 ? COLORS.buttonGradient : ["#CCCCCC", "#999999"]}
            style={[styles.buttonGradient, selected.length < 3 && styles.buttonDisabled]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Text style={styles.buttonText}>
              {getButtonText()}
            </Text>
            {selected.length >= 3 && (
              <Icon name="arrow-right" size={16} color={COLORS.textLight} style={styles.buttonIcon} />
            )}
          </LinearGradient>
        </TouchableOpacity>
      </Animated.View>
    </LinearGradient>
  );
}