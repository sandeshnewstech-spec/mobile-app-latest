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
import styles from "../styles/LocationStyles";

type Props = NativeStackScreenProps<RootStackParamList, "Location">;

const { width, height } = Dimensions.get("window");

const states = [
  { 
    name: "Gujarat", 
    icon: "map-marker", 
    subtitle: "Western India • Gandhinagar" 
  },
  { 
    name: "Maharashtra", 
    icon: "map-marker-radius", 
    subtitle: "Western India • Mumbai" 
  },
  { 
    name: "Delhi", 
    icon: "city", 
    subtitle: "Northern India • Capital" 
  },
  { 
    name: "Punjab", 
    icon: "map", 
    subtitle: "Northern India • Chandigarh" 
  },
  { 
    name: "Karnataka", 
    icon: "earth", 
    subtitle: "Southern India • Bangalore" 
  },
  { 
    name: "Tamil Nadu", 
    icon: "flag", 
    subtitle: "Southern India • Chennai" 
  },
  { 
    name: "Rajasthan", 
    icon: "terrain", 
    subtitle: "Northern India • Jaipur" 
  },
  { 
    name: "Uttar Pradesh", 
    icon: "home-city", 
    subtitle: "Northern India • Lucknow" 
  },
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

export default function LocationScreen({ navigation }: Props) {
  const [selectedState, setSelectedState] = useState<string>("");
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
        toValue: 1.03,
        duration: 120,
        useNativeDriver: true,
        easing: Easing.out(Easing.back(1.2))
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 120,
        useNativeDriver: true,
        easing: Easing.in(Easing.cubic)
      }),
    ]).start();
  };

  const handleStateSelect = (stateName: string) => {
    setSelectedState(stateName);
    animateSelect();
  };

  const renderLocationCard = ({ item }: { item: { name: string; icon: string; subtitle: string } }) => {
    const isSelected = selectedState === item.name;

    return (
      <Animated.View 
        style={[
          { transform: [{ scale: isSelected ? scaleAnim : 1 }] },
          { opacity: fadeAnim }
        ]}
      >
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => handleStateSelect(item.name)}
          style={styles.cardShadow}
        >
          {isSelected ? (
            <LinearGradient
              colors={COLORS.cardSelectedGradient}
              style={[styles.locationCard, styles.locationCardSelected]}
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
                
                <View style={styles.textContainer}>
                  <Text style={[styles.stateName, styles.textSelected]}>
                    {item.name}
                  </Text>
                  <Text style={[styles.stateSubtitle, styles.textSelected]}>
                    {item.subtitle}
                  </Text>
                </View>

                <View style={styles.selectedIndicator}>
                  <Icon
                    name="check"
                    size={14}
                    color={COLORS.primary[0]}
                    style={styles.checkIcon}
                  />
                </View>
                
                <View style={styles.glowEffect} />
              </View>
            </LinearGradient>
          ) : (
            <LinearGradient
              colors={COLORS.cardGradient}
              style={styles.locationCard}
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
                
                <View style={styles.textContainer}>
                  <Text style={styles.stateName}>
                    {item.name}
                  </Text>
                  <Text style={styles.stateSubtitle}>
                    {item.subtitle}
                  </Text>
                </View>
              </View>
            </LinearGradient>
          )}
        </TouchableOpacity>
      </Animated.View>
    );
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
          <Icon name="map-marker-radius" size={24} color={COLORS.textLight} />
        </LinearGradient>
        
        <View style={styles.headerTextContainer}>
          <Text style={styles.title}>Select Your Location</Text>
          <Text style={styles.subtitle}>
            Choose your state to get localized news and updates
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
          <Text style={styles.progressText}>Step 3 of 3 • Location Selection</Text>
        </View>
      </Animated.View>

      {/* LOCATIONS LIST */}
      <FlatList
        data={states}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        keyExtractor={(item) => item.name}
        renderItem={renderLocationCard}
      />

      {/* FLOATING ACTION BUTTON */}
      {selectedState !== "" && (
        <Animated.View style={[styles.buttonContainer, { opacity: fadeAnim }]}>
          <TouchableOpacity
            style={styles.button}
            onPress={() => navigation.navigate("Home")}
            activeOpacity={0.9}
          >
            <LinearGradient
              colors={COLORS.buttonGradient}
              style={styles.buttonGradient}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
            >
              <Text style={styles.buttonText}>
                Finish Setup
              </Text>
              <Icon name="check-all" size={18} color={COLORS.textLight} style={styles.buttonIcon} />
            </LinearGradient>
          </TouchableOpacity>
        </Animated.View>
      )}
    </LinearGradient>
  );
}