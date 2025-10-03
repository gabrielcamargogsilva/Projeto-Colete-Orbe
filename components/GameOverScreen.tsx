import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';

interface GameOverScreenProps {
    // Pontuação obtida na partida
    score: number;
    // Função para iniciar um novo jogo imediatamente
    onStartGame: () => void;
    // Função para retornar à tela inicial
    onGoHome: () => void;
}

export default function GameOverScreen({ score, onStartGame, onGoHome }: GameOverScreenProps) {
    return (
        <View style={styles.screenContainer}>
            <Text style={styles.title}>Fim de Jogo!</Text>
            <Text style={styles.scoreText}>Pontuação Final: {score}</Text>

            {/* Botão JOGAR NOVAMENTE */}
            <TouchableOpacity style={styles.button} onPress={onStartGame}>
                <Text style={styles.buttonText}>JOGAR NOVAMENTE</Text>
            </TouchableOpacity>

            {/* Botão PÁGINA INICIAL */}
            <TouchableOpacity style={styles.secondaryButton} onPress={onGoHome}>
                <Text style={styles.buttonText}>PÁGINA INICIAL</Text>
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
    scoreText: {
        fontSize: 28,
        fontWeight: 'bold',
        color: '#f1c40f',
        marginBottom: 30,
    },
    button: {
        backgroundColor: '#2ecc71',
        paddingVertical: 15,
        paddingHorizontal: 40,
        borderRadius: 8,
        elevation: 3,
        width: '80%', // Ajuste para melhor visualização
        alignItems: 'center',
        marginTop: 15,
    },
    secondaryButton: {
        backgroundColor: '#34495e',
        paddingVertical: 15,
        paddingHorizontal: 40,
        borderRadius: 8,
        elevation: 3,
        width: '80%', // Ajuste para melhor visualização
        alignItems: 'center',
        marginTop: 10,
    },
    buttonText: {
        color: '#fff',
        fontSize: 18,
        fontWeight: 'bold',
    },
});