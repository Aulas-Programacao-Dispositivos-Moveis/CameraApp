import { Button, StyleSheet, Text, View } from 'react-native';

type Props = {
  onRequestPermission: () => void;
};

export function PermissionScreen({ onRequestPermission }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>📷 CameraApp</Text>
      <Text style={styles.message}>
        Precisamos da sua permissão para acessar a câmera.
      </Text>
      <Button title="Conceder permissão" onPress={onRequestPermission} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', padding: 24 },
  title: { fontSize: 32, marginBottom: 16 },
  message: { textAlign: 'center', marginBottom: 24, color: '#555' },
});