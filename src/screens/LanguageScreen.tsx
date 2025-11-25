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
import Icon from "react-native-vector-icons/FontAwesome5";
import styles from "../styles/LanguageStyles";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../App";

type Props = NativeStackScreenProps<RootStackParamList, "Language">;

const { width, height } = Dimensions.get("window");

const languages = [
  { code: "EN", name: "English" },
  { code: "HI", name: "Hindi" },
  { code: "GU", name: "Gujarati" },
  { code: "MR", name: "Marathi" },
  { code: "PA", name: "Punjabi" },
  { code: "BN", name: "Bengali" },
  { code: "TA", name: "Tamil" },
  { code: "TE", name: "Telugu" },
  { code: "KN", name: "Kannada" },
  { code: "ML", name: "Malayalam" },
];

// Enhanced red gradient palette
const COLORS = {
  primary: ["#FF416C", "#FF4B2B", "#FF0000"], // Vibrant red to orange-red
  secondary: ["#FF6B6B", "#FF8E8E", "#FFA5A5"],
  background: ["#FFFFFF", "#FFF5F5", "#FFE8E8"], // White to soft pink
  cardGradient: ["#FFFFFF", "#FDFDFD", "#FAFAFA"],
  cardSelectedGradient: ["#FF416C", "#FF4B2B", "#FF0000"],
  buttonGradient: ["#FF416C", "#FF4B2B", "#FF0000"],
  textPrimary: "#1F2937",
  textSecondary: "#6B7280", 
  textLight: "#FFFFFF",
  border: "#F3F4F6",
  shadow: "rgba(255, 65, 108, 0.15)"
};

export default function LanguageScreen({ navigation }: Props) {
  const [selected, setSelected] = useState("EN");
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
        toValue: 1.08,
        duration: 120,
        useNativeDriver: true,
        easing: Easing.out(Easing.back(1.5))
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 120,
        useNativeDriver: true,
        easing: Easing.in(Easing.cubic)
      }),
    ]).start();
  };

  const handleLanguageSelect = (code: string) => {
    setSelected(code);
    animateSelect();
  };

  const renderLanguageCard = ({ item }: { item: { code: string; name: string } }) => {
    const isSelected = item.code === selected;

    return (
      <Animated.View 
        style={[
          { transform: [{ scale: isSelected ? scaleAnim : 1 }] },
          { opacity: fadeAnim }
        ]}
      >
        <TouchableOpacity
          activeOpacity={0.8}
          onPress={() => handleLanguageSelect(item.code)}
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
                <Text style={[styles.code, styles.textSelected]}>
                  {item.code}
                </Text>
                <Text style={[styles.name, styles.textSelected]}>
                  {item.name}
                </Text>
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
              style={styles.card}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 1 }}
            >
              <View style={styles.cardContent}>
                <Text style={styles.code}>{item.code}</Text>
                <Text style={styles.name}>{item.name}</Text>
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
          <Icon name="language" size={24} color={COLORS.textLight} />
        </LinearGradient>
        
        <View style={styles.headerTextContainer}>
          <Text style={styles.title}>Choose Your Language</Text>
          <Text style={styles.subtitle}>
            Select your preferred language for better experience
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
          <Text style={styles.progressText}>Step 1 of 3 • Language Selection</Text>
        </View>
      </Animated.View>

      {/* LANGUAGE GRID */}
      <FlatList
        data={languages}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        keyExtractor={(item) => item.code}
        renderItem={renderLanguageCard}
      />

      {/* FLOATING ACTION BUTTON */}
      <Animated.View style={[styles.buttonContainer, { opacity: fadeAnim }]}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("Interest")}
          activeOpacity={0.9}
        >
          <LinearGradient
            colors={COLORS.buttonGradient}
            style={styles.buttonGradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
          >
            <Text style={styles.buttonText}>Continue</Text>
            <Icon name="arrow-right" size={16} color={COLORS.textLight} style={styles.buttonIcon} />
          </LinearGradient>
        </TouchableOpacity>
      </Animated.View>
    </LinearGradient>
  );
}