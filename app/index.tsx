import React, { useState } from "react";
import { View } from "react-native";
// Importamos os componentes separados
import ColeteOrbe from "@/components/ColeteOrbe";
import HomeScreen from "@/components/HomeScreen";
import GameOverScreen from "@/components/GameOverScreen";


// Definição dos estados possíveis do jogo
type GameState = 'home' | 'playing' | 'gameOver';

// --- Componente Principal (Gerenciador de Telas) ---
export default function Index() {
  // Estado para controlar a tela atual
  const [gameState, setGameState] = useState<GameState>('home');
  // Estado para armazenar a pontuação da última partida
  const [lastScore, setLastScore] = useState(0);

  // Funções de Navegação
  const handleStartGame = () => {
    setGameState('playing');
  };

  // Esta função é chamada pelo ColeteOrbe quando o tempo zerar
  const handleGameOver = (finalScore: number) => {
    setLastScore(finalScore);
    setGameState('gameOver');
  };

  const handleGoHome = () => {
    setGameState('home');
  };

  // Renderiza a tela correta baseada no estado
  const renderScreen = () => {
    switch (gameState) {
      case 'home':
        return <HomeScreen onStartGame={handleStartGame} />;
      case 'playing':
        // O ColeteOrbe gerencia a lógica do jogo e chama onGameOver ao final
        return <ColeteOrbe onGameOver={handleGameOver} />;
      case 'gameOver':
        return (
          <GameOverScreen
            score={lastScore}
            onStartGame={handleStartGame}
            onGoHome={handleGoHome}
          />
        );
      default:
        return null;
    }
  };

  return (
    <View style={{ flex: 1 }}>
      {renderScreen()}
    </View>
  );
}