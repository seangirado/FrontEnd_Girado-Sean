import React, { useState } from 'react';
import { View, TextInput, Button, Text, StyleSheet } from 'react-native';
import axios from 'axios';

const AddStudent = () => {
  const [student, setStudent] = useState({
    student_id: '',
    full_name: '',
    course: '',
    year_level: '',
  });
  const [message, setMessage] = useState('');

  const handleChange = (name, value) => {
    setStudent({ ...student, [name]: value });
  };

  const handleSubmit = () => {
    axios.post('http://127.0.0.1:8000/api/students/', student)
      .then(() => setMessage('Student added successfully!'))
      .catch(() => setMessage('Error adding student.'));
  };

  return (
    <View style={styles.container}>
      <TextInput placeholder="Student ID" value={student.student_id} onChangeText={v => handleChange('student_id', v)} style={styles.input} />
      <TextInput placeholder="Full Name" value={student.full_name} onChangeText={v => handleChange('full_name', v)} style={styles.input} />
      <TextInput placeholder="Course" value={student.course} onChangeText={v => handleChange('course', v)} style={styles.input} />
      <TextInput placeholder="Year Level" value={student.year_level} onChangeText={v => handleChange('year_level', v)} style={styles.input} keyboardType="numeric" />
      <Button title="Add Student" onPress={handleSubmit} />
      {message ? <Text style={styles.message}>{message}</Text> : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  input: {
    width: '100%',
    padding: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 5,
  },
  message: {
    marginTop: 10,
    color: 'green',
  },
});

export default AddStudent;
