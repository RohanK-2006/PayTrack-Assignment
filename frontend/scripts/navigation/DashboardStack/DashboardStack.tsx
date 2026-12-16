import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { createNativeStackNavigator } from '@react-navigation/native-stack'
import { DashboardScreens } from '../../utils/constants'
import Dashboard from '../../screens/DashbaordScreens/Dashboard'
import AddPayment from '../../screens/DashbaordScreens/AddPayment'

const DashboardStack = () => {

  const Stack = createNativeStackNavigator();

  //Includes all screens related to dahboard stack.

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name={DashboardScreens.Dashboard} component={Dashboard} />
      <Stack.Screen name={DashboardScreens.AddPayment} component={AddPayment} />
    </Stack.Navigator>
  )
}

export default DashboardStack

const styles = StyleSheet.create({})