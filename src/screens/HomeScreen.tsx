import React from "react";
import {
    View,
    Text,
    TouchableOpacity,
    FlatList,
    Image,
    TextInput,
    ScrollView,
    StatusBar,
    Dimensions
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { RootStackParamList } from "../../App";
import styles from "../styles/HomeStyles";

// Reusable Components
const TopStoryCard = ({ item, index }: { item: any; index: number }) => (
    <TouchableOpacity style={styles.storyCard} activeOpacity={0.8}>
        <View style={styles.storyHeader}>
            <View style={styles.storyNumber}>
                <Text style={styles.numberText}>{index + 1}</Text>
            </View>
            <Text style={styles.storyTitle} numberOfLines={2}>{item.title}</Text>
        </View>
        <Image source={{ uri: item.image }} style={styles.storyImage} />
        <Text style={styles.storyDescription} numberOfLines={2}>{item.description}</Text>
        <View style={styles.storyFooter}>
            <Text style={styles.storyCategory}>{item.category}</Text>
            <Text style={styles.storyTime}>{item.time}</Text>
        </View>
    </TouchableOpacity>
);

const WebStoryCard = ({ item }: { item: any }) => (
    <TouchableOpacity style={styles.webStoryCard} activeOpacity={0.8}>
        <Image source={{ uri: item.image }} style={styles.webStoryImage} />
        <LinearGradient
            colors={['transparent', 'rgba(0,0,0,0.7)']}
            style={styles.webStoryOverlay}
        >
            <Text style={styles.webStoryTitle} numberOfLines={2}>{item.title}</Text>
        </LinearGradient>
    </TouchableOpacity>
);

const GalleryCard = ({ item }: { item: any }) => (
    <TouchableOpacity style={styles.galleryCard} activeOpacity={0.8}>
        <Image source={{ uri: item.image }} style={styles.galleryImage} />
        <View style={styles.galleryContent}>
            <Text style={styles.galleryTitle} numberOfLines={1}>{item.title}</Text>
            <Text style={styles.galleryCount}>{item.count}</Text>
        </View>
    </TouchableOpacity>
);

const SectionHeader = ({ title, onSeeAll }: { title: string; onSeeAll?: () => void }) => (
    <View style={styles.sectionHeader}>
        <Text style={styles.sectionTitle}>{title}</Text>
        <TouchableOpacity onPress={onSeeAll}>
            <Text style={styles.seeAllText}>See All</Text>
        </TouchableOpacity>
    </View>
);

const BreakingNewsBanner = ({ text }: { text: string }) => (
    <View style={styles.breakingNewsBanner}>
        <Icon name="alert-circle" size={16} color="#FFFFFF" />
        <Text style={styles.breakingText}>{text}</Text>
    </View>
);

type Props = NativeStackScreenProps<RootStackParamList, "Home">;

const { width, height } = Dimensions.get("window");

// Mock data with images
const topStories = [
    {
        id: '1',
        title: 'India Launches New Space Mission to Mars',
        description: 'Historic mission aims to study Martian atmosphere and climate patterns.',
        image: 'https://picsum.photos/300/150?random=11',
        category: 'Science',
        time: '2h ago',
        number: 1
    },
    {
        id: '2',
        title: 'Stock Market Hits All-Time High',
        description: 'Sensex crosses 75,000 mark for the first time in history.',
        image: 'https://picsum.photos/300/150?random=12',
        category: 'Business',
        time: '4h ago',
        number: 2
    },
    {
        id: '3',
        title: 'New Education Policy Implemented Nationwide',
        description: 'Focus on skill-based learning and digital education.',
        image: 'https://picsum.photos/300/150?random=13',
        category: 'Education',
        time: '6h ago',
        number: 3
    },
    {
        id: '4',
        title: 'Major Breakthrough in Renewable Energy',
        description: 'Scientists develop more efficient solar cell technology.',
        image: 'https://picsum.photos/300/150?random=14',
        category: 'Technology',
        time: '8h ago',
        number: 4
    },
    {
        id: '5',
        title: 'Sports Championship Finals This Weekend',
        description: 'National teams compete for the championship title.',
        image: 'https://picsum.photos/300/150?random=15',
        category: 'Sports',
        time: '1d ago',
        number: 5
    }
];

const webStories = [
    {
        id: '1',
        title: 'Tech Giants Announce AI Partnership',
        image: 'https://picsum.photos/120/160?random=1'
    },
    {
        id: '2',
        title: 'Climate Change Summit 2024',
        image: 'https://picsum.photos/120/160?random=2'
    },
    {
        id: '3',
        title: 'Startup Funding Reaches New High',
        image: 'https://picsum.photos/120/160?random=3'
    },
    {
        id: '4',
        title: 'Sports League Season Begins',
        image: 'https://picsum.photos/120/160?random=4'
    }
];

const galleryItems = [
    {
        id: '1',
        title: 'Festival Celebrations',
        image: 'https://picsum.photos/150/100?random=5',
        count: '24 Photos'
    },
    {
        id: '2',
        title: 'Political Rally',
        image: 'https://picsum.photos/150/100?random=6',
        count: '18 Photos'
    },
    {
        id: '3',
        title: 'Cultural Event',
        image: 'https://picsum.photos/150/100?random=7',
        count: '32 Photos'
    },
    {
        id: '4',
        title: 'Sports Championship',
        image: 'https://picsum.photos/150/100?random=8',
        count: '15 Photos'
    }
];

const COLORS = {
    primary: ["#FF416C", "#FF4B2B", "#FF0000"],
    textLight: "#FFFFFF"
};

export default function HomeScreen({ navigation }: Props) {
    const renderTopStory = ({ item, index }: { item: any; index: number }) => (
        <TopStoryCard item={item} index={index} />
    );

    const renderWebStory = ({ item }: { item: any }) => (
        <WebStoryCard item={item} />
    );

    const renderGalleryItem = ({ item }: { item: any }) => (
        <GalleryCard item={item} />
    );

    return (
        <View style={styles.container}>
            <StatusBar backgroundColor={COLORS.primary[0]} barStyle="light-content" />

            {/* HEADER SECTION */}
            <View style={styles.header}>
                {/* Top Header with Logo and Icons */}
                <View style={styles.headerTop}>
                    <View style={styles.logoContainer}>
                        <Image 
                            source={require('./../assets/logo/header-logo.png')} 
                            style={styles.logoImage}
                        />
                    </View>
                    <View style={styles.headerIcons}>
                        <TouchableOpacity style={styles.iconButton}>
                            <Icon name="bell-outline" size={20} color={COLORS.primary[0]} />
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.iconButton}>
                            <Icon name="bookmark-outline" size={20} color={COLORS.primary[0]} />
                        </TouchableOpacity>
                        <TouchableOpacity>
                            <Image
                                source={{ uri: 'https://picsum.photos/40/40?random=9' }}
                                style={styles.profileImage}
                            />
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Search Bar */}
                <TouchableOpacity style={styles.searchContainer} activeOpacity={0.8}>
                    <Icon name="magnify" size={20} color={COLORS.primary[0]} />
                    <Text style={styles.searchInput}>Search for news, topics, or channels</Text>
                </TouchableOpacity>

                {/* Location Tab */}
                <TouchableOpacity style={styles.locationTab} activeOpacity={0.8}>
                    <Icon name="map-marker" size={16} color={COLORS.primary[0]} />
                    <Text style={styles.locationText}>Mumbai, Maharashtra</Text>
                    <Icon name="chevron-down" size={16} color={COLORS.primary[0]} style={{ marginLeft: 4 }} />
                </TouchableOpacity>
            </View>

            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.contentContainer}>

                {/* BREAKING NEWS BANNER */}
                <BreakingNewsBanner text="Breaking: New Economic Policy Announced by Government" />

                {/* LIVE TV SECTION */}
                <View>
                    <SectionHeader title="📺 Live TV" />
                    <TouchableOpacity style={styles.liveTVContainer} activeOpacity={0.9}>
                        <Image
                            source={{ uri: 'https://picsum.photos/400/200?random=10' }}
                            style={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                right: 0,
                                bottom: 0
                            }} 
                        />
                        <LinearGradient
                            colors={['transparent', 'rgba(0,0,0,0.8)']}
                            style={styles.liveTVContent}
                        >
                            <View style={styles.liveBadge}>
                                <Icon name="radio-tower" size={12} color={COLORS.textLight} />
                                <Text style={styles.liveText}>LIVE</Text>
                            </View>
                            <Text style={styles.videoTitle}>Prime Minister's Address to Nation</Text>
                            <Text style={styles.videoSubtitle}>Live from Parliament • 25K watching</Text>
                        </LinearGradient>
                    </TouchableOpacity>
                </View>

                {/* TOP 10 STORIES SECTION */}
                <View style={styles.topStoriesContainer}>
                    <SectionHeader title="🔥 Top Stories" />
                    <FlatList
                        data={topStories}
                        renderItem={renderTopStory}
                        keyExtractor={item => item.id}
                        scrollEnabled={false}
                    />
                </View>

                {/* WEB STORIES SECTION */}
                <View style={styles.horizontalSection}>
                    <SectionHeader title="🌐 Web Stories" />
                    <FlatList
                        data={webStories}
                        renderItem={renderWebStory}
                        keyExtractor={item => item.id}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.webStoriesContainer}
                    />
                </View>

                {/* GALLERY SECTION */}
                <View style={styles.horizontalSection}>
                    <SectionHeader title="📷 Gallery" />
                    <FlatList
                        data={galleryItems}
                        renderItem={renderGalleryItem}
                        keyExtractor={item => item.id}
                        horizontal
                        showsHorizontalScrollIndicator={false}
                        contentContainerStyle={styles.galleryContainer}
                    />
                </View>
            </ScrollView>
        </View>
    );
}