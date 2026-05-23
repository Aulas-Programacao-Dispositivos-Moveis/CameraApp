"use client";  // ← adicione essa linha no topo, antes de qualquer import

import { useCameraPermissions } from 'expo-camera';
import { useState } from 'react';
import { Alert, Platform } from 'react-native';
import { CameraScreen } from '../components/CameraScreen';
import { PermissionScreen } from '../components/PermissionScreen';
import { PreviewScreen } from '../components/PreviewScreen';

export default function App() {
  const [permission, requestPermission] = useCameraPermissions();
  const [photoUri, setPhotoUri] = useState<string | null>(null);

  // Ainda carregando as permissões
  if (!permission) return null;

  // Permissão negada → pede ao usuário
  if (!permission.granted) {
    return <PermissionScreen onRequestPermission={requestPermission} />;
  }

  // Foto tirada → mostra prévia
  if (photoUri) {
    async function handleSave() {
      if (Platform.OS === 'web') {
        Alert.alert('Não suportado', 'Salvar na galeria não é suportado no browser.');
        return;
      }

      const MediaLibrary = await import('expo-media-library') as typeof import('expo-media-library');

      const { status } = await MediaLibrary.requestPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permissão negada', 'Não foi possível salvar a foto.');
        return;
      }

      await MediaLibrary.saveToLibraryAsync(photoUri!);
      Alert.alert('Salvo!', 'Foto salva na galeria.');
      setPhotoUri(null);
    }

    return (
      <PreviewScreen
        uri={photoUri}
        onRetake={() => setPhotoUri(null)}
        onSave={handleSave}
      />
    );
  }

  // Tela principal da câmera
  return <CameraScreen onPictureTaken={setPhotoUri} />;
}