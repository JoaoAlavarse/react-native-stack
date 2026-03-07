import { Ionicons } from "@expo/vector-icons";
import {
  DrawerContentScrollView,
  DrawerItemList,
} from "@react-navigation/drawer";
import { Drawer } from "expo-router/drawer";
import React from "react";
import { Image, Text, View } from "react-native";

export default function RootLayout() {
  function CustomDrawer(props: any) {
    return (
      <DrawerContentScrollView {...props} contentContainerStyle={{ flex: 1 }}>
        <View style={{ flex: 1, justifyContent: "space-between" }}>
          <View>
            <View style={{ padding: 20 }}>
              <Text style={{ fontSize: 20 }}>Meu App</Text>
            </View>

            <DrawerItemList {...props} />
          </View>

          <View
            style={{
              padding: 20,
              borderTopWidth: 1,
              borderTopColor: "#ddd",
              alignItems: "center",
            }}
          >
            <Image
              source={{ uri: "https://i.pravatar.cc/170" }}
              style={{
                width: 80,
                height: 80,
                borderRadius: 40,
                marginBottom: 10,
              }}
            />

            <Text style={{ fontSize: 18, fontWeight: "bold" }}>João Silva</Text>

            <Text style={{ color: "gray" }}>joao@email.com</Text>
          </View>
        </View>
      </DrawerContentScrollView>
    );
  }

  return (
    <Drawer
      screenOptions={{
        drawerStyle: {
          backgroundColor: "purple",
          width: 220,
        },
        drawerInactiveTintColor: "green",
        drawerActiveTintColor: "yellow",
      }}
      drawerContent={(props) => <CustomDrawer {...props} />}
    >
      <Drawer.Screen
        name="index"
        options={{
          title: "Home",
          drawerIcon: ({ size, color }) => (
            <Ionicons name="home" size={size} color={color} />
          ),
        }}
      />
      <Drawer.Screen
        name="teladois"
        options={{
          title: "Configurações",
          drawerIcon: ({ size, color }) => (
            <Ionicons name="settings" size={size} color={color} />
          ),
        }}
      />
    </Drawer>
  );
}
