import { useState } from 'react';
import { StyleSheet } from 'react-native';
import { ThemedView } from '@/components/themed-view';
import { ThemedText } from '@/components/themed-text';
import { BotonCantidad } from '@/components/boton-cantidad';

const PRECIO_HAMBURGUESA = 18000;

export default function HomeScreen() {
  const [cantidad, setCantidad] = useState(0);

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={styles.titulo}>Mi App de Pedidos</ThemedText>

      <ThemedView style={styles.card}>
        <ThemedText type="subtitle">Hamburguesa Clásica</ThemedText>
        <ThemedText style={styles.precio}>$ {PRECIO_HAMBURGUESA.toLocaleString('es-CO')} COP</ThemedText>

        <ThemedView style={styles.controles}>
          <BotonCantidad simbolo="-" onPress={() => setCantidad(cantidad > 0 ? cantidad - 1 : 0)} />
          <ThemedText style={styles.cantidadTexto}>{cantidad}</ThemedText>
          <BotonCantidad simbolo="+" onPress={() => setCantidad(cantidad + 1)} />
        </ThemedView>
      </ThemedView>

      <ThemedView style={styles.resumenCard}>
        <ThemedText type="defaultSemiBold">Resumen del Pedido</ThemedText>
        <ThemedText>Cantidad total: {cantidad}</ThemedText>
        <ThemedText>Total a pagar: $ {(cantidad * PRECIO_HAMBURGUESA).toLocaleString('es-CO')} COP</ThemedText>
      </ThemedView>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 20 },
  titulo: { marginBottom: 20, textAlign: 'center' },
  card: { padding: 20, borderRadius: 10, width: '100%', alignItems: 'center', borderWidth: 1, borderColor: '#ccc' },
  precio: { fontSize: 16, opacity: 0.7, marginVertical: 10 },
  controles: { flexDirection: 'row', alignItems: 'center', gap: 15, backgroundColor: 'transparent' },
  cantidadTexto: { fontSize: 18, marginHorizontal: 10 },
  resumenCard: { marginTop: 20, padding: 15, borderRadius: 8, width: '100%', borderStyle: 'dashed', borderWidth: 1, borderColor: '#2e7d32' },
});