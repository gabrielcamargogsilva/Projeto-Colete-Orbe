import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';

interface HomeScreenProps {
    // Função chamada quando o botão "JOGAR" é pressionado
    onStartGame: () => void;
}

export default function HomeScreen({ onStartGame }: HomeScreenProps) {
    return (
        <View style={styles.screenContainer}>
            <Text style={styles.title}>Colete a Orbe Flutuante</Text>
            <Text style={styles.subtitle}>Use o giroscópio do seu celular para controlar a bola e coletar as orbes.</Text>

            <TouchableOpacity style={styles.button} onPress={onStartGame}>
                <Text style={styles.buttonText}>JOGAR</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    screenContainer: {
        flex: 1,
        backgroundColor: '#2c3e50',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
    },
    title: {
        fontSize: 32,
        fontWeight: 'bold',
        color: '#ecf0f1',
        marginBottom: 20,
        textAlign: 'center',
    },
    subtitle: {
        fontSize: 18,
        color: '#bdc3c7',
        marginBottom: 40,
        textAlign: 'center',
    },
    button: {
        backgroundColor: '#2ecc71',
        paddingVertical: 15,
        paddingHorizontal: 40,
        borderRadius: 8,
        elevation: 3,
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});