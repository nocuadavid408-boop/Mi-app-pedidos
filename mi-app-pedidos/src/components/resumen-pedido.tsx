import { StyleSheet } from 'react-native';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';

type Props = {
  cantidad: number;
  precio: number;
};

export function ResumenPedido({ cantidad, precio }: Props) {
  return (
    <ThemedView style={styles.resumenCard}>
      <ThemedText type="defaultSemiBold">Resumen del Pedido</ThemedText>
      <ThemedText>Cantidad total: {cantidad}</ThemedText>
      <ThemedText>Total a pagar: $ {(cantidad * precio).toLocaleString('es-CO')} COP</ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  resumenCard: { marginTop: 20, padding: 15, borderRadius: 8, width: '100%', borderStyle: 'dashed', borderWidth: 1, borderColor: '#2e7d32' },
});

