import { Button, Image, StyleSheet, View } from 'react-native';

type Props = {
  uri: string;
  onRetake: () => void;
  onSave: () => void;
};

export function PreviewScreen({ uri, onRetake, onSave }: Props) {
  return (
    <View style={styles.container}>
      <Image source={{ uri }} style={styles.image} />
      <View style={styles.buttons}>
        <Button title="Tirar outra" onPress={onRetake} color="#888" />
        <Button title="Salvar foto" onPress={onSave} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'black' },
  image: { flex: 1 },
  buttons: {
    flexDirection: 'row', justifyContent: 'space-around',
    padding: 24, backgroundColor: 'black',
  },
});