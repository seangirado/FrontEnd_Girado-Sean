import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Homepage from './Homepage';
import StudentList from './StudentList';
import AddStudent from './AddStudent';

const Stack = createNativeStackNavigator();

const Dashboard = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Homepage">
        <Stack.Screen name="Homepage" component={Homepage} />
        <Stack.Screen name="StudentList" component={StudentList} />
        <Stack.Screen name="AddStudent" component={AddStudent} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Dashboard;
