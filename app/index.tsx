import {
  Alert,
  Button,
  Image,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

export default function Index() {
  const handleAddToCart = () => {
    Alert.alert("AddToCart", "Add To Cart Success!", [{ text: "OK" }]);
  };
  const handleOrderNow = () => {
    Alert.alert("OrderNow", "Order Success!", [{ text: "OK" }]);
  };
  const handleViewDetails = () => {
    Alert.alert("ViewDetails", "See details product", [{ text: "OK" }]);
  };
  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>Mini Restaurant Menu</Text>
        <Text style={styles.text}>React Native Homework Project</Text>

        <Image
          style={styles.image}
          source={require("../assets/images/SuonBBQ.jpg")}
        />
        <Text style={styles.name}>BBQ Pork Ribs</Text>
        <Text style={styles.description} numberOfLines={2}>
          Juicy grilled BBQ pork ribs marinated in our signature sweet-spicy BBQ
          sauce, served with rice, avocado, fresh vegetables, and a side salad.
          Meaty, tender, and full of American-style BBQ flavor.
        </Text>
        <Text style={styles.price}>14.99$</Text>
        <Text style={styles.tag}>Best Seller</Text>
        <View style={styles.actionRow}>
          <TouchableOpacity
            style={styles.addtocartButton}
            onPress={handleAddToCart}>
            <Text style={styles.addtocartButtonText}>Add To Cart</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.orderNowButton}
            onPress={handleOrderNow}>
            <Text style={styles.orderNowButtonText}>Order Now</Text>
          </TouchableOpacity>
        </View>
        <View style={styles.viewDetails}>
          <Button title="View Details" onPress={handleViewDetails}></Button>
        </View>
        <Text style={styles.platformText}>You are using android</Text>
      </View>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ccc",
  },
  card: {
    width: "100%",
    backgroundColor: "#fff",
    padding: 24,
    alignItems: "center",
    maxWidth: 350,
    borderRadius: 18,
    shadowRadius: 20,
    shadowOffset: {
      width: 0,
      height: 4,
    },
  },
  image: {
    width: 300,
    height: 250,
    borderRadius: "25%",
    marginBottom: 16,
  },
  name: {
    fontSize: 24,
    fontWeight: 800,
    color: "#131313",
    marginBottom: 5,
    right: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: 800,
    color: "#131313",
    marginBottom: 5,
    alignContent: "center",
  },
  description: {
    fontSize: 15,
    color: "#565656",
    textAlign: "center",
    marginBottom: 18,
    lineHeight: 20,
    paddingHorizontal: 8,
  },
  price: {
    fontSize: 15,
    color: "#f20505",
    fontWeight: 600,
    right: 110,
  },
  tag: {
    fontSize: 15,
    backgroundColor: "#e7f30c",
    color: "#f61010",
    fontWeight: 600,
    left: 100,
    marginBottom: 10,
    bottom: 20,
  },
  actionRow: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 10,
  },
  addtocartButton: {
    backgroundColor: "blue",
    paddingHorizontal: 20,
    paddingVertical: 10,
    fontSize: 15,
    borderRadius: 8,
  },
  addtocartButtonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 15,
  },
  orderNowButton: {
    backgroundColor: "blue",
    paddingHorizontal: 20,
    paddingVertical: 10,
    fontSize: 15,
    borderRadius: 8,
  },
  orderNowButtonText: {
    color: "#ffff",
    fontWeight: "700",
    fontSize: 15,
  },
  viewDetails: {
    width: "100%",
    marginBottom: 16,
    marginTop: 6,
    shadowRadius: 20,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    elevation: 6,
    shadowOpacity: 0.3,
    shadowColor: "black",
  },
  platformText: { fontSize: 11, color: "#a7a7a7", marginTop: 8 },
  text: {
    marginBottom: 20,
  },
});
