import { useState } from "react";
import {
    View, Text, TextInput, ScrollView, StyleSheet 
} from 'react-native' ;

import StudentCard from './StudentCard';

export default function StudentDirectory(){
    const [query, setQuery] = useState('');

const [students, setStudents] = useState ([
 { id: "s1", name: "Ana Cruz", year: "3rd Year", photoUrl:
    "https://i.pravatar.cc/100?img=1" , flagged: false },
 { id: "s2", name: "Bea Santos", year: "2nd Year", photoUrl: 
    "https://i.pravatar.cc/100?img=2" , flagged: false },
 { id: "s3", name: "Cid Ramos", year: "4th Year", photoUrl: 
    "https://i.pravatar.cc/100?img=3" , flagged: false },
 { id: "s4", name: "Dex Alonzo", year: "1st Year", photoUrl: 
    "https://i.pravatar.cc/100?img=4" , flagged: false },
 { id: "s5", name: "Eli Tan", year: "3rd Year", photoUrl: 
    "https://i.pravatar.cc/100?img=5" , flagged: false },
]);

function toggleFlag(id) {
    setStudents(previous =>
        previous.map(student =>
            student.id === id
            ? { ...student, flagged : !student.flagged }
            : student
        )
    );
}

return (
    <View style={styles.container}>

    <View style= {styles.header}>
    <Text style={styles.title}> Student Directory</Text>
    <Text style={styles.subtitle}>
        {students.length} students this term
    </Text>
    </View>

    <TextInput
    placeholder="Search students..."
    value={query}
    onChangeText={setQuery}
    style={styles.search}
    />
    <ScrollView style={styles.list}>
        {students
         .filter(student =>
            student.name.toLowerCase().includes(query.toLowerCase())
         )
         .map(student => (
            <StudentCard
            key={student.id}
            id={student.id}
            name={student.name}
            year={student.year}
            photoUrl={student.photoUrl}
            flagged={student.flagged}
            onToggleFlag={toggleFlag}
            />
        ))}
    </ScrollView>
    </View>
);
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        paddingTop: 40,
        backgroundColor: 'White',
    },
    header: {
        backgroundColor: '#260640',
        padding: 20,
    },
    title : {
        color: 'white',
        fontSize: 22,
        fontWeight: 'bold',
    },
    subtitle: {
        color: '#D8CBEA',
        fontSize: 8,

    },
    search: {
        backgroundColor: '#F0EBF7',
        borderRadius: 10,
        padding: 12,
        margin: 15,
    },
    list: {
        paddingHorizontal: 15,
    },
});