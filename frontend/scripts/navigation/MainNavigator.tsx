import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { NavigationContainer } from '@react-navigation/native'
import DashboardStack from './DashboardStack/DashboardStack'


//Wraps the entire navigation
const MainNavigator = () => {
  return (
      <NavigationContainer>
        <DashboardStack/>
      </NavigationContainer>
  )
}

export default MainNavigator

const styles = StyleSheet.create({})