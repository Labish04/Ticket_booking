import { FontAwesome, Ionicons, MaterialIcons } from "@expo/vector-icons";
import React, { useState } from "react";
import {
    Image,
    SafeAreaView,
    ScrollView,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from "react-native";

interface Trip {
  id: string;
  driver: {
    name: string;
    rating: number;
    trips: number;
    image: string;
  };
  spotsRemaining: number;
  totalSpots: number;
  from: string;
  to: string;
  date: string;
  deliveryTime: string;
  stores: string[];
  fee: {
    min: number;
    max: number;
  };
}

const mockTrips: Trip[] = [
  {
    id: "1",
    driver: {
      name: "John D.",
      rating: 4.9,
      trips: 84,
      image: "https://via.placeholder.com/60?text=J",
    },
    spotsRemaining: 1,
    totalSpots: 3,
    from: "Reston",
    to: "Brandon",
    date: "Mon, May 26",
    deliveryTime: "9:00 PM",
    stores: ["costco", "walmart", "target", "shoppers", "dollara"],
    fee: { min: 25, max: 35 },
  },
  {
    id: "2",
    driver: {
      name: "Sarah M.",
      rating: 5.0,
      trips: 67,
      image: "https://via.placeholder.com/60?text=S",
    },
    spotsRemaining: 2,
    totalSpots: 3,
    from: "Virden",
    to: "Winnipeg",
    date: "Tue, May 27",
    deliveryTime: "8:30 PM",
    stores: ["superstore", "safeway", "coop", "homedepot", "tigergiant"],
    fee: { min: 20, max: 30 },
  },
  {
    id: "3",
    driver: {
      name: "Mike T.",
      rating: 4.8,
      trips: 57,
      image: "https://via.placeholder.com/60?text=M",
    },
    spotsRemaining: 1,
    totalSpots: 3,
    from: "Melita",
    to: "Brandon",
    date: "Wed, May 28",
    deliveryTime: "9:00 PM",
    stores: ["walmart", "nofrills", "shoppers", "dollarama", "target"],
    fee: { min: 22, max: 32 },
  },
];

const storeLogos: { [key: string]: string } = {
  costco: "🛒",
  walmart: "🟦",
  target: "🎯",
  shoppers: "💊",
  dollara: "💚",
  superstore: "🏪",
  safeway: "🔴",
  coop: "🏪",
  homedepot: "🧡",
  tigergiant: "🐯",
  nofrills: "📦",
  dollarama: "💚",
};

export default function Index() {
  const [activeTab, setActiveTab] = useState<"trips" | "requests">("trips");
  const [searchText, setSearchText] = useState("");

  const renderTripCard = (trip: Trip) => (
    <View key={trip.id} style={styles.tripCard}>
      {/* Driver Info Header */}
      <View style={styles.driverHeader}>
        <View style={styles.driverLeft}>
          <Image
            source={{ uri: trip.driver.image }}
            style={styles.driverAvatar}
          />
          <View>
            <Text style={styles.driverName}>{trip.driver.name}</Text>
            <View style={styles.ratingRow}>
              <FontAwesome name="star" size={16} color="#FDB022" />
              <Text style={styles.rating}>{trip.driver.rating}</Text>
              <Text style={styles.trips}>({trip.driver.trips} trips)</Text>
            </View>
          </View>
        </View>
        <View style={styles.spotsRemaining}>
          <Ionicons name="people" size={16} color="#2ECC71" />
          <Text style={styles.spotsText}>
            {trip.spotsRemaining} of {trip.totalSpots} spots remaining
          </Text>
        </View>
      </View>

      {/* Route */}
      <View style={styles.route}>
        <Text style={styles.routeText}>
          <Text style={styles.locationBold}>{trip.from}</Text>
          <Text style={styles.arrow}> → </Text>
          <Text style={styles.locationBold}>{trip.to}</Text>
        </Text>
      </View>

      {/* Date and Time */}
      <View style={styles.dateTimeRow}>
        <View style={styles.dateTimeItem}>
          <MaterialIcons name="event" size={16} color="#333" />
          <Text style={styles.dateTimeText}>{trip.date}</Text>
        </View>
        <Text style={styles.separator}>|</Text>
        <View style={styles.dateTimeItem}>
          <MaterialIcons name="access-time" size={16} color="#333" />
          <Text style={styles.dateTimeText}>
            Deliver by {trip.deliveryTime} latest
          </Text>
        </View>
      </View>

      {/* Store Logos */}
      <View style={styles.storesContainer}>
        {trip.stores.map((store, index) => (
          <View key={index} style={styles.storeLogo}>
            <Text style={styles.storeLogoText}>
              {storeLogos[store] || "🏪"}
            </Text>
          </View>
        ))}
      </View>

      {/* Fee and Buttons */}
      <View style={styles.feeSection}>
        <View>
          <Text style={styles.feeLabel}>Est. Driver Fee</Text>
          <Text style={styles.feeAmount}>
            ${trip.fee.min} – ${trip.fee.max}
          </Text>
        </View>
        <View style={styles.buttonsRow}>
          <TouchableOpacity style={styles.viewTripBtn}>
            <Text style={styles.viewTripBtnText}>View Trip</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.messageBtn}>
            <Ionicons name="chatbubble" size={18} color="white" />
            <Text style={styles.messageBtnText}>Message Driver</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <Ionicons name="car" size={28} color="#003D7A" />
          <Text style={styles.headerTitle}>OnTheWay</Text>
        </View>
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.headerIcon}>
            <Ionicons name="notifications" size={24} color="#333" />
            <View style={styles.notificationBadge} />
          </TouchableOpacity>
          <TouchableOpacity style={styles.headerIcon}>
            <Ionicons name="person-circle" size={28} color="#333" />
          </TouchableOpacity>
        </View>
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === "trips" && styles.activeTab]}
          onPress={() => setActiveTab("trips")}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "trips" && styles.activeTabText,
            ]}
          >
            Trips
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === "requests" && styles.activeTab]}
          onPress={() => setActiveTab("requests")}
        >
          <Text
            style={[
              styles.tabText,
              activeTab === "requests" && styles.activeTabText,
            ]}
          >
            Open Requests
          </Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <Ionicons name="search" size={20} color="#999" />
          <TextInput
            style={styles.searchInput}
            placeholder="Search trips, locations or stores..."
            value={searchText}
            onChangeText={setSearchText}
            placeholderTextColor="#999"
          />
        </View>

        {/* Filters and Filters Badge Row */}
        <View style={styles.filtersRowContainer}>
          {/* Filters */}
          <View style={styles.filtersContainer}>
            <TouchableOpacity style={styles.filterBtn}>
              <MaterialIcons name="location-on" size={16} color="#003D7A" />
              <Text style={styles.filterText}>All Locations</Text>
              <MaterialIcons name="expand-more" size={16} color="#003D7A" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.filterBtn}>
              <MaterialIcons name="event" size={16} color="#003D7A" />
              <Text style={styles.filterText}>Any Date</Text>
              <MaterialIcons name="expand-more" size={16} color="#003D7A" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.filterBtn}>
              <MaterialIcons name="store" size={16} color="#003D7A" />
              <Text style={styles.filterText}>All Stores</Text>
              <MaterialIcons name="expand-more" size={16} color="#003D7A" />
            </TouchableOpacity>
            <TouchableOpacity style={styles.moreBtn}>
              <Text style={styles.moreText}>More</Text>
              <MaterialIcons name="expand-more" size={16} color="#003D7A" />
            </TouchableOpacity>
          </View>

          {/* Filters Badge */}
          <TouchableOpacity style={styles.filterBadge}>
            <Ionicons name="filter" size={16} color="#003D7A" />
            <Text style={styles.filterBadgeText}>Filters</Text>
          </TouchableOpacity>
        </View>

        {/* Trip Cards */}
        <View style={styles.tripsContainer}>
          {mockTrips.map((trip) => renderTripCard(trip))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = {
  container: {
    flex: 1,
    backgroundColor: "#F5F5F5",
  } as const,
  header: {
    flexDirection: "row" as const,
    justifyContent: "space-between" as const,
    alignItems: "center" as const,
    paddingHorizontal: 16,
    paddingVertical: 12,
    backgroundColor: "white",
    borderBottomWidth: 1,
    borderBottomColor: "#EEE",
  },
  headerLeft: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    gap: 8,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "700" as const,
    color: "#003D7A",
  },
  headerRight: {
    flexDirection: "row" as const,
    gap: 16,
  },
  headerIcon: {
    position: "relative" as const,
  },
  notificationBadge: {
    position: "absolute" as const,
    top: 0,
    right: 0,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#FDB022",
  },
  tabsContainer: {
    flexDirection: "row" as const,
    backgroundColor: "white",
    borderBottomWidth: 1,
    borderBottomColor: "#EEE",
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    alignItems: "center" as const,
    borderBottomWidth: 3,
    borderBottomColor: "transparent",
  },
  activeTab: {
    borderBottomColor: "#003D7A",
  },
  tabText: {
    fontSize: 16,
    color: "#999",
    fontWeight: "500" as const,
  },
  activeTabText: {
    color: "#003D7A",
  },
  content: {
    flex: 1,
    paddingHorizontal: 12,
    paddingTop: 12,
  },
  searchContainer: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    backgroundColor: "white",
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 8,
    marginBottom: 12,
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 14,
    color: "#333",
  },
  filtersRowContainer: {
    flexDirection: "row" as const,
    justifyContent: "space-between" as const,
    alignItems: "center" as const,
    marginBottom: 12,
    gap: 8,
  },
  filtersContainer: {
    flex: 1,
    flexDirection: "row" as const,
    gap: 8,
    justifyContent: "flex-start" as const,
  },
  filterBtn: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderWidth: 1,
    borderColor: "#DDD",
    borderRadius: 6,
    gap: 4,
  },
  filterText: {
    fontSize: 12,
    color: "#333",
    fontWeight: "500" as const,
  },
  moreBtn: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    gap: 4,
  },
  moreText: {
    fontSize: 12,
    color: "#003D7A",
    fontWeight: "500" as const,
  },
  filterBadge: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    paddingHorizontal: 12,
    paddingVertical: 6,
    backgroundColor: "white",
    borderRadius: 4,
    gap: 4,
    borderWidth: 1,
    borderColor: "#003D7A",
  },
  filterBadgeText: {
    fontSize: 12,
    color: "#003D7A",
    fontWeight: "600" as const,
  },
  tripsContainer: {
    gap: 12,
    marginBottom: 12,
  },
  tripCard: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 16,
    gap: 12,
  },
  driverHeader: {
    flexDirection: "row" as const,
    justifyContent: "space-between" as const,
    alignItems: "flex-start" as const,
  },
  driverLeft: {
    flexDirection: "row" as const,
    alignItems: "flex-start" as const,
    gap: 12,
    flex: 1,
  },
  driverAvatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  driverName: {
    fontSize: 18,
    fontWeight: "700" as const,
    color: "#333",
  },
  ratingRow: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    gap: 4,
    marginTop: 4,
  },
  rating: {
    fontSize: 14,
    fontWeight: "600" as const,
    color: "#333",
  },
  trips: {
    fontSize: 12,
    color: "#999",
  },
  spotsRemaining: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    backgroundColor: "#E8F5E9",
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 4,
    gap: 4,
  },
  spotsText: {
    fontSize: 12,
    color: "#2ECC71",
    fontWeight: "600" as const,
  },
  route: {
    marginVertical: 4,
  },
  routeText: {
    fontSize: 16,
  },
  locationBold: {
    fontWeight: "700" as const,
    color: "#333",
  },
  arrow: {
    color: "#999",
    marginHorizontal: 8,
  },
  dateTimeRow: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    gap: 8,
  },
  dateTimeItem: {
    flexDirection: "row" as const,
    alignItems: "center" as const,
    gap: 6,
  },
  dateTimeText: {
    fontSize: 12,
    color: "#666",
  },
  separator: {
    color: "#DDD",
  },
  storesContainer: {
    flexDirection: "row" as const,
    gap: 8,
    flexWrap: "wrap" as const,
  },
  storeLogo: {
    width: 50,
    height: 50,
    borderRadius: 6,
    backgroundColor: "#F5F5F5",
    justifyContent: "center" as const,
    alignItems: "center" as const,
  },
  storeLogoText: {
    fontSize: 24,
  },
  feeSection: {
    flexDirection: "row" as const,
    justifyContent: "space-between" as const,
    alignItems: "flex-end" as const,
  },
  feeLabel: {
    fontSize: 12,
    color: "#999",
  },
  feeAmount: {
    fontSize: 18,
    fontWeight: "700" as const,
    color: "#333",
    marginTop: 4,
  },
  buttonsRow: {
    flexDirection: "row" as const,
    gap: 10,
  },
  viewTripBtn: {
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderWidth: 2,
    borderColor: "#003D7A",
    borderRadius: 8,
  },
  viewTripBtnText: {
    fontSize: 12,
    fontWeight: "600" as const,
    color: "#003D7A",
  },
  messageBtn: {
    flexDirection: "row" as const,
    paddingHorizontal: 16,
    paddingVertical: 10,
    backgroundColor: "#003D7A",
    borderRadius: 8,
    alignItems: "center" as const,
    gap: 6,
  },
  messageBtnText: {
    fontSize: 12,
    fontWeight: "600" as const,
    color: "white",
  },
};
