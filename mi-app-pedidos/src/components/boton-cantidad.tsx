import { StyleSheet, Text, TouchableOpacity } from 'react-native';

type Props = { simbolo: string; onPress: () => void };

export function BotonCantidad({ simbolo, onPress }: Props) {
  return (
    <TouchableOpacity style={styles.boton} onPress={onPress}>
      <Text style={styles.texto}>{simbolo}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  boton: { backgroundColor: '#2e7d32', paddingHorizontal: 15, paddingVertical: 8, borderRadius: 5 },
  texto: { color: '#fff', fontSize: 18, fontWeight: 'bold' },
});

