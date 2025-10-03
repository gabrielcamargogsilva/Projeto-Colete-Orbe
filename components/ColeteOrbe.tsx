import React, { useState, useEffect, useRef } from 'react';
import { StyleSheet, View, Dimensions, Text } from 'react-native';
import { Gyroscope } from 'expo-sensors';

const { width, height } = Dimensions.get('window');
const PLAYER_SIZE = 50;
const ORB_SIZE = 30;
const INITIAL_TIME = 15; // Tempo inicial do jogo em segundos
const TIME_BONUS = 5;   // Tempo extra por nível concluído (agora maior, 5s)
const GYRO_SENSITIVITY = 7; // NOVO: Reduzido de 10 para 5 para menor sensibilidade

// Definição do tipo para as posições
type Position = { x: number; y: number };

// A função que gera uma posição aleatória para um único orbe.
const generateRandomPosition = (): Position => {
    const position = {
        x: Math.random() * (width - ORB_SIZE),
        y: Math.random() * (height - ORB_SIZE),
    };
    return position;
};

// Funções para gerar um array de posições, baseado no nível atual.
const generateLevelOrbs = (currentLevel: number): Position[] => {
    // NOVO: O número de orbes é IGUAL ao número do nível.
    const numberOfOrbs = currentLevel;
    const newPositions: Position[] = [];
    for (let i = 0; i < numberOfOrbs; i++) {
        newPositions.push(generateRandomPosition());
    }
    return newPositions;
};


// Definição da prop para o componente
interface ColeteOrbeProps {
    onGameOver: (finalScore: number) => void;
}

export default function ColeteOrbe({ onGameOver }: ColeteOrbeProps) {
    // --- ESTADOS DO JOGO ---
    const [data, setData] = useState({ x: 0, y: 0, z: 0 });
    const [playerPosition, setPlayerPosition] = useState({ x: width / 2, y: height / 2 });

    const [level, setLevel] = useState(1);
    // NOVO: Inicia com 1 orbe (para o nível 1)
    const [orbPositions, setOrbPositions] = useState<Position[]>(generateLevelOrbs(1));

    const [score, setScore] = useState(0);
    const [highScore, setHighScore] = useState(0);
    const [timeLeft, setTimeLeft] = useState(INITIAL_TIME);

    // NOVO: Controla quantas orbes foram coletadas ANTES de subir de nível
    const [orbsCollectedInLevel, setOrbsCollectedInLevel] = useState(0);

    // Para evitar que o useEffect de tempo dispare a função onGameOver múltiplas vezes
    const gameEndedRef = useRef(false);


    // --- LÓGICA DO GIROSCÓPIO E MOVIMENTO ---
    // Configuração do Gyroscope
    useEffect(() => {
        Gyroscope.setUpdateInterval(16);
        const subscription = Gyroscope.addListener(gyroscopeData => {
            setData(gyroscopeData);
        });
        return () => subscription.remove();
    }, []);

    // Movimento do Jogador (Controle Invertido para o Efeito "Gravidade"!)
    useEffect(() => {
        if (timeLeft <= 0) return;

        // NOVO CÁLCULO: Invertemos os sinais de ambos os eixos.

        // Eixo X: Inclinar para a direita (data.y positivo) move para a direita (newX +).
        let newX = playerPosition.x + data.y * GYRO_SENSITIVITY;

        // Eixo Y: Inclinar a ponta para baixo (data.x positivo) move para baixo (newY +).
        let newY = playerPosition.y + data.x * GYRO_SENSITIVITY;

        // Limites da tela (mantidos)
        if (newX < 0) newX = 0;
        if (newX > width - PLAYER_SIZE) newX = width - PLAYER_SIZE;
        if (newY < 0) newY = 0;
        if (newY > height - PLAYER_SIZE) newY = height - PLAYER_SIZE;

        setPlayerPosition({ x: newX, y: newY });
    }, [data, timeLeft]);


    // --- LÓGICA DO TEMPORIZADOR REGRESSIVO ---
    useEffect(() => {
        if (timeLeft <= 0 && !gameEndedRef.current) {
            gameEndedRef.current = true;
            onGameOver(score);
            return;
        }

        if (timeLeft <= 0) return;

        const timerId = setInterval(() => {
            setTimeLeft(prevTime => prevTime - 1);
        }, 1000);

        return () => clearInterval(timerId);

    }, [timeLeft, score]);


    // --- LÓGICA DE COLISÃO, PONTUAÇÃO E NÍVEL ---
    useEffect(() => {
        const playerCenterX = playerPosition.x + PLAYER_SIZE / 2;
        const playerCenterY = playerPosition.y + PLAYER_SIZE / 2;

        // Cria uma cópia do array de orbes para modificação
        const newOrbPositions = [...orbPositions];
        let orbCollected = false;
        let collectedIndex = -1;

        // 1. Verifica Colisão
        for (let i = 0; i < newOrbPositions.length; i++) {
            const orb = newOrbPositions[i];

            const orbCenterX = orb.x + ORB_SIZE / 2;
            const orbCenterY = orb.y + ORB_SIZE / 2;

            const dx = playerCenterX - orbCenterX;
            const dy = playerCenterY - orbCenterY;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < (PLAYER_SIZE / 2) + (ORB_SIZE / 2)) {
                orbCollected = true;
                collectedIndex = i;
                break;
            }
        }

        // Se uma orbe foi coletada:
        if (orbCollected) {

            // 2. Remove a orbe coletada (NÃO gera uma nova)
            newOrbPositions.splice(collectedIndex, 1);
            setOrbPositions(newOrbPositions);

            // 3. Adicionar Pontuação e Atualizar Contador de Nível
            setScore(prevScore => {
                const newScore = prevScore + 1;
                setHighScore(prevHighScore => Math.max(prevHighScore, newScore));
                return newScore;
            });

            setOrbsCollectedInLevel(prevCount => {
                const newCount = prevCount + 1;
                const totalOrbsForThisLevel = level; // O nível atual define o total

                // 4. Lógica de Fim de Nível (Todas as orbes foram coletadas?)
                if (newCount >= totalOrbsForThisLevel) {

                    // 4.a. Aumentar Tempo
                    setTimeLeft(prevTime => prevTime + TIME_BONUS);

                    // 4.b. Avançar Nível
                    setLevel(prevLevel => {
                        const nextLevel = prevLevel + 1;
                        // 4.c. Gerar as orbes do próximo nível (Nível 2 terá 2 orbes, etc.)
                        setOrbPositions(generateLevelOrbs(nextLevel));
                        return nextLevel;
                    });

                    // 4.d. Resetar o contador de orbes para o próximo nível
                    return 0;
                }

                return newCount;
            });
        }
    }, [playerPosition]);


    // --- RENDERIZAÇÃO ---
    return (
        <View style={styles.container}>

            {/* Interface de Informações */}
            <View style={styles.scoreContainer}>
                <Text style={styles.infoText}>Nível: {level}</Text>
                <Text style={styles.infoText}>Orbes: {score}</Text>
                <Text style={styles.infoText}>Recorde: {highScore}</Text>
                <Text style={[styles.timeText, { color: timeLeft <= 5 ? '#e74c3c' : '#fff' }]}>
                    Tempo: {timeLeft > 0 ? timeLeft : '0'}s
                </Text>
            </View>

            {/* Renderiza Múltiplas Orbes */}
            {orbPositions.map((orb, index) => (
                <View
                    key={index}
                    style={[
                        styles.orb,
                        {
                            left: orb.x,
                            top: orb.y,
                        },
                    ]}
                />
            ))}

            {/* Jogador */}
            <View
                style={[
                    styles.player,
                    {
                        left: playerPosition.x,
                        top: playerPosition.y,
                    },
                ]}
            />
        </View>
    );
}

// Estilos (mantidos do código anterior)
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#2c3e50',
    },
    scoreContainer: {
        position: 'absolute',
        top: 50,
        left: 0,
        right: 0,
        flexDirection: 'row',
        justifyContent: 'space-around',
        paddingHorizontal: 5,
        zIndex: 10,
    },
    infoText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#ecf0f1',
        marginHorizontal: 5,
    },
    timeText: {
        fontSize: 16,
        fontWeight: 'bold',
        color: '#ecf0f1',
        marginHorizontal: 5,
    },
    player: {
        position: 'absolute',
        width: PLAYER_SIZE,
        height: PLAYER_SIZE,
        borderRadius: PLAYER_SIZE / 2,
        backgroundColor: 'coral',
        borderWidth: 2,
        borderColor: '#fff',
    },
    orb: {
        position: 'absolute',
        width: ORB_SIZE,
        height: ORB_SIZE,
        borderRadius: ORB_SIZE / 2,
        backgroundColor: '#3498db',
        borderWidth: 2,
        borderColor: '#fff',
    },
});