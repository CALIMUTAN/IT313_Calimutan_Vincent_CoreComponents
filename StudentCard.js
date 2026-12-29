import { View, Text, Image, Pressable, StyleSheet } from 'react-native';

export default function StudentCard({
  id, name, year, photoUrl, flagged, onToggleFlag
}) {
  return (
    <View style={styles.card}>
      <Image
        source={{ uri: photoUrl }}
        style={styles.image}
      />

      <View style={{ flex: 1 }}>
        <Text>{name}</Text>
        <Text>{year}</Text>
      </View>

      <Pressable
        onPress={() => onToggleFlag(id)}
        style={({ pressed }) => ({
          padding: 10,
          borderRadius: 5,
          backgroundColor: pressed
            ? 'gray'
            : flagged ? 'orange' : 'lightblue',
        })}
      >
        <Text>
          {flagged ? 'Flagged' : 'Flag for Advising'}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 10,
    marginVertical: 5,
    backgroundColor: '#eeeeee',
    borderRadius: 10,
    gap: 10,
  },
  image: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
});