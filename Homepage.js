import React from 'react';
import { View, Button, StyleSheet } from 'react-native';

const Homepage = ({ navigation }) => {
  return (
    <View style={styles.container}>
      <Button title="View Students" onPress={() => navigation.navigate('StudentList')} />
      <Button title="Add Student" onPress={() => navigation.navigate('AddStudent')} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 20,
  },
});

export default Homepage;
