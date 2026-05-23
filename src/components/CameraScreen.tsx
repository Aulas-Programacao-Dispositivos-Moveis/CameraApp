import { CameraType, CameraView, FlashMode } from 'expo-camera';
import { useRef, useState } from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type Props = {
  onPictureTaken: (uri: string) => void;
};

export function CameraScreen({ onPictureTaken }: Props) {
  const cameraRef = useRef<CameraView>(null);
  const [facing, setFacing] = useState<CameraType>('back');
  const [flash, setFlash] = useState<FlashMode>('off');

  async function takePicture() {
    const photo = await cameraRef.current?.takePictureAsync({ quality: 0.8 });
    if (photo?.uri) onPictureTaken(photo.uri);
  }

  function toggleFacing() {
    setFacing(f => (f === 'back' ? 'front' : 'back'));
  }

  function toggleFlash() {
    setFlash(f => (f === 'off' ? 'on' : 'off'));
  }

  return (
    <View style={styles.container}>
      <CameraView ref={cameraRef} style={styles.camera} facing={facing} flash={flash}>
        <View style={styles.controls}>
          <TouchableOpacity style={styles.iconButton} onPress={toggleFlash}>
            <Text style={styles.icon}>{flash === 'off' ? '🔦' : '⚡'}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.captureButton} onPress={takePicture} />

          <TouchableOpacity style={styles.iconButton} onPress={toggleFacing}>
            <Text style={styles.icon}>🔄</Text>
          </TouchableOpacity>
        </View>
      </CameraView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  camera: { flex: 1 },
  controls: {
    position: 'absolute', bottom: 40,
    width: '100%', flexDirection: 'row',
    justifyContent: 'space-around', alignItems: 'center',
  },
  captureButton: {
    width: 72, height: 72, borderRadius: 36,
    backgroundColor: 'white', borderWidth: 4, borderColor: '#ccc',
  },
  iconButton: {
    width: 50, height: 50, borderRadius: 25,
    backgroundColor: 'rgba(0,0,0,0.4)',
    justifyContent: 'center', alignItems: 'center',
  },
  icon: { fontSize: 22 },
});