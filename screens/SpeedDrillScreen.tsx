// /screens/SpeedDrillScreen.tsx

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { View, Text, StyleSheet, Platform, Dimensions, TextInput, ScrollView, TouchableOpacity, Alert, Image, useWindowDimensions, TextInput as TextInputType } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { LinearGradient } from 'expo-linear-gradient';
import * as Animatable from 'react-native-animatable';
import * as Haptics from 'expo-haptics';
import { useTranslation } from 'react-i18next';
import { BarChart3 } from 'lucide-react-native';
import { Ionicons } from '@expo/vector-icons';
import { useAuth } from '../hooks/useAuth';
import { saveSpeedDrillSession } from '../services/dataService';
import PremiumTheme from '../config/premiumTheme';
import CircularTimer from '../components/CircularTimer';
import ConfettiAnimation from '../components/ConfettiAnimation';
import Mascot from '../components/Mascot';
import { getMascotMessageForContext, getMascotMessageForPerformance } from '../utils/mascotMessages';

const { width } = Dimensions.get('window');
const isWeb = Platform.OS === 'web';
const MAX_WIDTH = 600;

type SpeedDrillScreenProps = NativeStackScreenProps<any, 'SpeedDrill'>;

type DifficultyLevel = 'easy' | 'medium' | 'hard';
type OperationType = 'multiplication' | 'division' | 'addition' | 'subtraction';

interface Question {
    num1: number;
    num2: number;
    operation: OperationType;
    answer: number;
}

interface MistakeRecord {
    question: Question;
    userAnswer: number;
    questionNumber: number;
}

type GameState = 'setup' | 'playing' | 'results' | 'review';

const SpeedDrillScreen: React.FC<SpeedDrillScreenProps> = ({ navigation }) => {
    const { t } = useTranslation();
    const { user } = useAuth(); // NOUVEAU : Récupérer l'utilisateur pour sauvegarder
    const { width: windowWidth, height: windowHeight } = useWindowDimensions();
    const isIPadLandscape = Platform.OS === 'ios' && windowWidth > 900 && windowWidth > windowHeight;
    const isIPadPortrait = Platform.OS === 'ios' && windowWidth >= 768 && windowHeight > windowWidth && !isIPadLandscape;
    const isIPhone = Platform.OS === 'ios' && windowWidth < 768 && !isIPadLandscape && !isIPadPortrait;
    const inputRef = useRef<TextInputType>(null);
    
    // Configuration
    const [difficulty, setDifficulty] = useState<DifficultyLevel>('easy');
    const [operationType, setOperationType] = useState<OperationType>('multiplication');
    
    // Fonction pour retourner au dashboard
    const handleBack = () => {
        navigation.goBack();
    };
    
    // État du jeu
    const [gameState, setGameState] = useState<GameState>('setup');
    const [questions, setQuestions] = useState<Question[]>([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [userAnswer, setUserAnswer] = useState('');
    const [correctAnswers, setCorrectAnswers] = useState(0);
    const [timeLeft, setTimeLeft] = useState(60);
    const [startTime, setStartTime] = useState<number | null>(null);
    const [endTime, setEndTime] = useState<number | null>(null);
    const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
    const [mistakes, setMistakes] = useState<MistakeRecord[]>([]); // Enregistrer les erreurs
    const [showConfetti, setShowConfetti] = useState(false); // NOUVEAU : Confettis

    // Générateur de nombres selon la difficulté
    const generateNumber = useCallback((difficulty: DifficultyLevel, operation: OperationType): { min: number; max: number } => {
        if (operation === 'multiplication') {
            switch (difficulty) {
                case 'easy': return { min: 2, max: 10 };
                case 'medium': return { min: 5, max: 15 };
                case 'hard': return { min: 10, max: 25 };
            }
        } else if (operation === 'division') {
            switch (difficulty) {
                case 'easy': return { min: 2, max: 10 };
                case 'medium': return { min: 5, max: 12 };
                case 'hard': return { min: 5, max: 20 };
            }
        } else if (operation === 'addition') {
            switch (difficulty) {
                case 'easy': return { min: 1, max: 50 };
                case 'medium': return { min: 20, max: 100 };
                case 'hard': return { min: 50, max: 500 };
            }
        } else { // subtraction
            switch (difficulty) {
                case 'easy': return { min: 1, max: 50 };
                case 'medium': return { min: 20, max: 100 };
                case 'hard': return { min: 50, max: 500 };
            }
        }
    }, []);

    // NOUVEAU : Générer une astuce pédagogique pour une question
    const generateHint = useCallback((question: Question): string => {
        const { num1, num2, operation, answer } = question;
        
        if (operation === 'multiplication') {
            // Décomposition en dizaines et unités
            if (num1 >= 10 || num2 >= 10) {
                const larger = num1 > num2 ? num1 : num2;
                const smaller = num1 > num2 ? num2 : num1;
                const tens = Math.floor(larger / 10) * 10;
                const ones = larger % 10;
                
                if (ones === 0) {
                    return `${larger} × ${smaller} = (${tens} × ${smaller}) = ${answer}`;
                } else {
                    const step1 = tens * smaller;
                    const step2 = ones * smaller;
                    return `${larger} × ${smaller} = (${tens} × ${smaller}) + (${ones} × ${smaller})\n        = ${step1} + ${step2}\n        = ${answer}`;
                }
            } else {
                return `${num1} × ${num2} = ${answer}\n(Table de multiplication)`;
            }
        } else if (operation === 'division') {
            return `${num1} ÷ ${num2} = ${answer}\nVérification: ${answer} × ${num2} = ${num1}`;
        } else if (operation === 'addition') {
            if (num1 >= 10 && num2 >= 10) {
                // Décomposition en dizaines et unités
                const tens1 = Math.floor(num1 / 10) * 10;
                const ones1 = num1 % 10;
                const tens2 = Math.floor(num2 / 10) * 10;
                const ones2 = num2 % 10;
                return `${num1} + ${num2} = (${tens1} + ${tens2}) + (${ones1} + ${ones2})\n        = ${tens1 + tens2} + ${ones1 + ones2}\n        = ${answer}`;
            } else {
                return `${num1} + ${num2} = ${answer}`;
            }
        } else { // subtraction
            if (num1 >= 10 && num2 >= 10) {
                const tens1 = Math.floor(num1 / 10) * 10;
                const ones1 = num1 % 10;
                const tens2 = Math.floor(num2 / 10) * 10;
                const ones2 = num2 % 10;
                return `${num1} − ${num2} = (${tens1} − ${tens2}) + (${ones1} − ${ones2})\n        = ${tens1 - tens2} + ${ones1 - ones2}\n        = ${answer}`;
            } else {
                return `${num1} − ${num2} = ${answer}`;
            }
        }
    }, []);

    // Génération d'une question
    const generateQuestion = useCallback((operation: OperationType, difficulty: DifficultyLevel): Question => {
        const range = generateNumber(difficulty, operation);
        
        if (operation === 'division') {
            // Pour la division, on génère d'abord le résultat et le diviseur
            const answer = Math.floor(Math.random() * (range.max - range.min + 1)) + range.min;
            const num2 = Math.floor(Math.random() * (range.max - range.min + 1)) + range.min;
            const num1 = answer * num2; // Assure une division exacte
            return { num1, num2, operation, answer };
        } else if (operation === 'subtraction') {
            // Pour la soustraction, on assure un résultat positif
            const num1 = Math.floor(Math.random() * (range.max - range.min + 1)) + range.min;
            const num2 = Math.floor(Math.random() * num1) + 1;
            const answer = num1 - num2;
            return { num1, num2, operation, answer };
        } else {
            const num1 = Math.floor(Math.random() * (range.max - range.min + 1)) + range.min;
            const num2 = Math.floor(Math.random() * (range.max - range.min + 1)) + range.min;
            let answer: number;
            
            if (operation === 'multiplication') {
                answer = num1 * num2;
            } else { // addition
                answer = num1 + num2;
            }
            
            return { num1, num2, operation, answer };
        }
    }, [generateNumber]);

    // Générer 10 questions
    const generateQuestions = useCallback(() => {
        const newQuestions: Question[] = [];
        for (let i = 0; i < 10; i++) {
            newQuestions.push(generateQuestion(operationType, difficulty));
        }
        setQuestions(newQuestions);
    }, [operationType, difficulty, generateQuestion]);

    // Timer
    useEffect(() => {
        if (gameState === 'playing' && timeLeft > 0) {
            const timer = setTimeout(() => {
                setTimeLeft(timeLeft - 1);
            }, 1000);
            return () => clearTimeout(timer);
        } else if (gameState === 'playing' && timeLeft === 0) {
            endGame();
        }
    }, [gameState, timeLeft]);

    // Démarrer le jeu
    const startGame = () => {
        generateQuestions();
        setGameState('playing');
        setCurrentQuestionIndex(0);
        setCorrectAnswers(0);
        setTimeLeft(60);
        setUserAnswer('');
        setStartTime(Date.now());
        setEndTime(null);
        setFeedback(null);
        setMistakes([]); // NOUVEAU : Réinitialiser les erreurs
    };

    // Terminer le jeu
    const endGame = async () => {
        const endTime = Date.now();
        setGameState('results');
        setEndTime(endTime);
        
        // NOUVEAU : Confettis si bon score (80%+)
        const finalAccuracy = questions.length > 0 ? (correctAnswers / questions.length) * 100 : 0;
        if (finalAccuracy >= 80) {
            setShowConfetti(true);
            setTimeout(() => setShowConfetti(false), 3000);
        }
        
        // Sauvegarder la session dans Supabase
        if (user?.id && startTime) {
            try {
                const accuracy = questions.length > 0 ? (correctAnswers / questions.length) * 100 : 0;
                const timeSeconds = Math.round((endTime - startTime) / 1000);
                
                await saveSpeedDrillSession({
                    user_id: user.id,
                    operation_type: operationType,
                    difficulty: difficulty,
                    score: correctAnswers,
                    total_questions: questions.length,
                    accuracy: accuracy,
                    time_seconds: timeSeconds
                });
                
                console.log("Session Speed Drill sauvegardée avec succès");
                
                // NOUVEAU : Recharger les stats après la sauvegarde
                const updatedStats = await fetchSpeedDrillStats(user.id);
                setStats(updatedStats);
            } catch (error) {
                console.error("Erreur lors de la sauvegarde de la session:", error);
                // Ne pas bloquer l'utilisateur si la sauvegarde échoue
            }
        }
    };

    // Soumettre une réponse
    const submitAnswer = () => {
        if (!userAnswer.trim()) {
            Alert.alert(t('global.error'), 'Veuillez entrer une réponse');
            return;
        }

        const currentQuestion = questions[currentQuestionIndex];
        const userAnswerNum = parseInt(userAnswer);
        const isCorrect = userAnswerNum === currentQuestion.answer;

        if (isCorrect) {
            setCorrectAnswers(correctAnswers + 1);
            setFeedback('correct');
            // Haptic feedback sur mobile
            if (Platform.OS !== 'web') {
                Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            }
        } else {
            setFeedback('incorrect');
            if (Platform.OS !== 'web') {
                Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
            }
            // Enregistrer l'erreur
            setMistakes(prev => [...prev, {
                question: currentQuestion,
                userAnswer: userAnswerNum,
                questionNumber: currentQuestionIndex + 1
            }]);
        }

        // Attendre 500ms pour montrer le feedback, puis passer à la question suivante
        setTimeout(() => {
            if (currentQuestionIndex < questions.length - 1) {
                setCurrentQuestionIndex(currentQuestionIndex + 1);
                setUserAnswer('');
                setFeedback(null);
                // Refocus sur l'input pour la prochaine question
                setTimeout(() => {
                    inputRef.current?.focus();
                }, 100);
            } else {
                endGame();
            }
        }, 500);
    };

    // Symbole de l'opération
    const getOperationSymbol = (operation: OperationType): string => {
        switch (operation) {
            case 'multiplication': return '×';
            case 'division': return '÷';
            case 'addition': return '+';
            case 'subtraction': return '−';
        }
    };

    // Configuration du header
    React.useLayoutEffect(() => {
        navigation.setOptions({
            headerShown: true,
            headerBackVisible: true,
            headerTitle: () => (
                    <Text style={{ 
                        fontSize: 17, 
                        fontWeight: '600',
                        color: PremiumTheme.colors.darkGray 
                    }}>
                        {t('speed_drills.title')}
                    </Text>
            ),
            headerRight: () => (
                <TouchableOpacity 
                    onPress={() => navigation.navigate('SpeedDrillStats')}
                    style={{ 
                        marginRight: 0,
                        padding: 6,
                    }}
                    activeOpacity={0.7}
                >
                    <BarChart3 size={20} color="#3B82F6" strokeWidth={2.5} />
                </TouchableOpacity>
            ),
        });
    }, [navigation, t]);

    // Écran de configuration
    if (gameState === 'setup') {
        const setupMessage = getMascotMessageForContext('speedDrillStart');
        
        // LAYOUT iPad PAYSAGE
        // iPad (paysage ET portrait)
        const isIPad = isIPadLandscape || isIPadPortrait;
        if (isIPad) {
        return (
                <SafeAreaView style={[styles.safeArea, { backgroundColor: '#F8FAFC' }]}>
                    <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
                    <View style={{ flex: 1, flexDirection: isIPadLandscape ? 'row' : 'column', padding: 32, gap: 24 }}>
                        {/* Mascotte et description */}
                        <View style={{ 
                            flex: isIPadLandscape ? 1 : undefined, 
                            backgroundColor: '#FFFFFF',
                            borderRadius: 28,
                            padding: isIPadPortrait ? 28 : 40,
                            justifyContent: 'center',
                            alignItems: 'center',
                            shadowColor: '#6366F1',
                            shadowOffset: { width: 0, height: 8 },
                            shadowOpacity: 0.1,
                            shadowRadius: 24,
                            elevation: 8
                        }}>
                            <LinearGradient
                                colors={['#6366F1', '#8B5CF6']}
                                style={{
                                    width: 140,
                                    height: 140,
                                    borderRadius: 70,
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    marginBottom: 28
                                }}
                            >
                                <Image
                                    source={require('../assets/explorer-mascot.png')}
                                    style={{ width: 110, height: 110, resizeMode: 'contain' }}
                                />
                            </LinearGradient>
                            
                            <Text style={{ 
                                fontSize: 32, 
                                fontFamily: 'PlusJakartaSans_800ExtraBold',
                                color: '#1F2937',
                                marginBottom: 16,
                                textAlign: 'center'
                            }}>
                                Speed Drill
                            </Text>
                            
                            <Text style={{ 
                                fontSize: 18, 
                                fontFamily: 'PlusJakartaSans_400Regular',
                                color: '#6B7280',
                                textAlign: 'center',
                                lineHeight: 28,
                                paddingHorizontal: 20
                            }}>
                                {t('speed_drills.description')}
                            </Text>
                            
                            <View style={{ 
                                flexDirection: 'row', 
                                gap: 16, 
                                marginTop: 32,
                                flexWrap: 'wrap',
                                justifyContent: 'center'
                            }}>
                                <View style={{ 
                                    backgroundColor: '#EEF2FF', 
                                    paddingHorizontal: 20, 
                                    paddingVertical: 12, 
                                    borderRadius: 12,
                                    flexDirection: 'row',
                                    alignItems: 'center'
                                }}>
                                    <Ionicons name="time" size={20} color="#6366F1" style={{ marginRight: 8 }} />
                                    <Text style={{ fontSize: 16, fontFamily: 'PlusJakartaSans_600SemiBold', color: '#4F46E5' }}>
                                        60 secondes
                                    </Text>
                                </View>
                                <View style={{ 
                                    backgroundColor: '#FEF3C7', 
                                    paddingHorizontal: 20, 
                                    paddingVertical: 12, 
                                    borderRadius: 12,
                                    flexDirection: 'row',
                                    alignItems: 'center'
                                }}>
                                    <Ionicons name="help-circle" size={20} color="#D97706" style={{ marginRight: 8 }} />
                                    <Text style={{ fontSize: 16, fontFamily: 'PlusJakartaSans_600SemiBold', color: '#B45309' }}>
                                        10 questions
                                    </Text>
                                </View>
                            </View>
                        </View>

                        {/* Colonne droite - Configuration */}
                        <View style={{ 
                            flex: 1, 
                            backgroundColor: '#FFFFFF',
                            borderRadius: 28,
                            padding: 40,
                            shadowColor: '#000',
                            shadowOffset: { width: 0, height: 8 },
                            shadowOpacity: 0.08,
                            shadowRadius: 24,
                            elevation: 8
                        }}>
                            {/* Section Difficulty */}
                            <View style={{ marginBottom: 36 }}>
                                <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 20 }}>
                                    <View style={{ 
                                        width: 48, 
                                        height: 48, 
                                        borderRadius: 14, 
                                        backgroundColor: '#FEF3C7',
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        marginRight: 14
                                    }}>
                                        <Ionicons name="speedometer" size={26} color="#D97706" />
                                    </View>
                                    <Text style={{ fontSize: 22, fontFamily: 'PlusJakartaSans_700Bold', color: '#1F2937' }}>
                                        {t('speed_drills.level')}
                                    </Text>
                                </View>
                                
                                <View style={{ flexDirection: 'row', gap: 12 }}>
                                    {(['easy', 'medium', 'hard'] as DifficultyLevel[]).map((level) => (
                                        <TouchableOpacity
                                            key={level}
                                            style={{
                                                flex: 1,
                                                paddingVertical: 18,
                                                paddingHorizontal: 16,
                                                borderRadius: 16,
                                                borderWidth: 3,
                                                borderColor: difficulty === level ? '#6366F1' : '#E5E7EB',
                                                backgroundColor: difficulty === level ? '#EEF2FF' : '#F9FAFB',
                                                alignItems: 'center'
                                            }}
                                            onPress={() => setDifficulty(level)}
                                            activeOpacity={0.7}
                                        >
                                            <Text style={{
                                                fontSize: 17,
                                                fontFamily: difficulty === level ? 'PlusJakartaSans_700Bold' : 'PlusJakartaSans_500Medium',
                                                color: difficulty === level ? '#4F46E5' : '#6B7280'
                                            }}>
                                                {t(`speed_drills.${level}`)}
                                            </Text>
                                        </TouchableOpacity>
                                    ))}
                                </View>
                            </View>

                            {/* Section Operation Type */}
                            <View style={{ marginBottom: 36 }}>
                                <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: 20 }}>
                                    <View style={{ 
                                        width: 48, 
                                        height: 48, 
                                        borderRadius: 14, 
                                        backgroundColor: '#E0E7FF',
                                        justifyContent: 'center',
                                        alignItems: 'center',
                                        marginRight: 14
                                    }}>
                                        <Ionicons name="calculator" size={26} color="#4F46E5" />
                                    </View>
                                    <Text style={{ fontSize: 22, fontFamily: 'PlusJakartaSans_700Bold', color: '#1F2937' }}>
                                        {t('speed_drills.type_math')}
                                    </Text>
                                </View>
                                
                                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
                                    {(['multiplication', 'division', 'addition', 'subtraction'] as OperationType[]).map((type) => (
                                        <TouchableOpacity
                                            key={type}
                                            style={{
                                                paddingVertical: 16,
                                                paddingHorizontal: 24,
                                                borderRadius: 16,
                                                borderWidth: 3,
                                                borderColor: operationType === type ? '#6366F1' : '#E5E7EB',
                                                backgroundColor: operationType === type ? '#EEF2FF' : '#F9FAFB'
                                            }}
                                            onPress={() => setOperationType(type)}
                                            activeOpacity={0.7}
                                        >
                                            <Text style={{
                                                fontSize: 17,
                                                fontFamily: operationType === type ? 'PlusJakartaSans_700Bold' : 'PlusJakartaSans_500Medium',
                                                color: operationType === type ? '#4F46E5' : '#6B7280'
                                            }}>
                                                {t(`speed_drills.${type}`)}
                                            </Text>
                                        </TouchableOpacity>
                                    ))}
                                </View>
                            </View>

                            {/* Bouton Start */}
                            <TouchableOpacity onPress={startGame} activeOpacity={0.8} style={{ marginTop: 'auto' }}>
                                <LinearGradient
                                    colors={['#6366F1', '#8B5CF6']}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 1 }}
                                    style={{
                                        paddingVertical: 22,
                                        borderRadius: 20,
                                        alignItems: 'center',
                                        flexDirection: 'row',
                                        justifyContent: 'center',
                                        shadowColor: '#6366F1',
                                        shadowOffset: { width: 0, height: 8 },
                                        shadowOpacity: 0.4,
                                        shadowRadius: 16,
                                        elevation: 8
                                    }}
                                >
                                    <Ionicons name="flash" size={26} color="#FFFFFF" style={{ marginRight: 12 }} />
                                    <Text style={{ 
                                        fontSize: 20,
                                        fontFamily: 'PlusJakartaSans_700Bold',
                                        color: '#FFFFFF'
                                    }}>
                                        {t('speed_drills.start_button')}
                                    </Text>
                                </LinearGradient>
                            </TouchableOpacity>
                        </View>
                    </View>
                    </ScrollView>
                </SafeAreaView>
            );
        }
        
        // LAYOUT MOBILE (Premium iPhone)
        return (
            <SafeAreaView style={[styles.safeArea, isIPhone && { backgroundColor: '#F9FAFB' }]}>
                <ScrollView contentContainerStyle={[styles.scrollContent, isIPhone && { paddingHorizontal: 18 }]} showsVerticalScrollIndicator={false}>
                    <View style={styles.container}>
                        {/* Hero Section avec Mascotte */}
                        <Animatable.View animation="fadeInDown" duration={600} style={{ 
                            alignItems: 'center', 
                            marginBottom: isIPhone ? 20 : 24,
                            paddingTop: isIPhone ? 4 : 8,
                        }}>
                            <Animatable.View animation="bounceIn" delay={200} duration={800}>
                                <View style={{
                                    width: isIPhone ? 80 : 100,
                                    height: isIPhone ? 80 : 100,
                                    borderRadius: isIPhone ? 40 : 50,
                                    backgroundColor: isIPhone ? '#EEF2FF' : 'rgba(99, 102, 241, 0.08)',
                                    justifyContent: 'center',
                                    alignItems: 'center',
                                    marginBottom: isIPhone ? 12 : 16,
                                    ...PremiumTheme.shadows.sm,
                                }}>
                                    <Image
                                        source={require('../assets/explorer-mascot.png')}
                                        style={{
                                            width: isIPhone ? 64 : 80,
                                            height: isIPhone ? 64 : 80,
                                            resizeMode: 'contain',
                                        }}
                                    />
                                </View>
                            </Animatable.View>
                            
                            <Text style={{ 
                                fontSize: isIPhone ? 13 : 15, 
                                fontFamily: isIPhone ? 'PlusJakartaSans_500Medium' : undefined,
                                color: '#64748B',
                                textAlign: 'center',
                                lineHeight: isIPhone ? 20 : 22,
                                paddingHorizontal: isIPhone ? 16 : 20,
                            }}>
                                {t('speed_drills.description')}
                            </Text>
                        </Animatable.View>

                        {/* Section Difficulty */}
                        <View style={{ marginBottom: isIPhone ? 20 : 24 }}>
                            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: isIPhone ? 10 : 12 }}>
                                {isIPhone ? (
                                    <View style={{ width: 28, height: 28, borderRadius: 8, backgroundColor: '#D1FAE5', justifyContent: 'center', alignItems: 'center', marginRight: 8 }}>
                                        <Ionicons name="trophy" size={14} color="#10B981" />
                                    </View>
                                ) : (
                                <Text style={{ fontSize: 18, marginRight: 8 }}>🎯</Text>
                                )}
                                <Text style={{ 
                                    fontSize: isIPhone ? 14 : 16, 
                                    fontWeight: isIPhone ? undefined : '700', 
                                    fontFamily: isIPhone ? 'PlusJakartaSans_700Bold' : undefined,
                                    color: '#1F2937' 
                                }}>
                                    {t('speed_drills.level')}
                                </Text>
                            </View>
                            
                            <View style={styles.buttonGroup}>
                                {(['easy', 'medium', 'hard'] as DifficultyLevel[]).map((level) => (
                                    <TouchableOpacity
                                        key={level}
                                        style={[
                                            styles.optionButton, 
                                            difficulty === level && {
                                                backgroundColor: PremiumTheme.colors.primary,
                                                borderColor: PremiumTheme.colors.primary,
                                            }
                                        ]}
                                        onPress={() => setDifficulty(level)}
                                        activeOpacity={0.7}
                                    >
                                        <Text style={[
                                            styles.optionButtonText, 
                                            difficulty === level && { color: '#FFFFFF', fontWeight: '700' }
                                        ]}>
                                            {t(`speed_drills.${level}`)}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>

                        {/* Section Operation Type */}
                        <View style={{ marginBottom: isIPhone ? 20 : 24 }}>
                            <View style={{ flexDirection: 'row', alignItems: 'center', marginBottom: isIPhone ? 10 : 12 }}>
                                {isIPhone ? (
                                    <View style={{ width: 28, height: 28, borderRadius: 8, backgroundColor: '#FEF3C7', justifyContent: 'center', alignItems: 'center', marginRight: 8 }}>
                                        <Ionicons name="calculator" size={14} color="#D97706" />
                                    </View>
                                ) : (
                                <Text style={{ fontSize: 18, marginRight: 8 }}>🔢</Text>
                                )}
                                <Text style={{ 
                                    fontSize: isIPhone ? 14 : 16, 
                                    fontWeight: isIPhone ? undefined : '700', 
                                    fontFamily: isIPhone ? 'PlusJakartaSans_700Bold' : undefined,
                                    color: '#1F2937' 
                                }}>
                                    {t('speed_drills.type_math')}
                                </Text>
                            </View>
                            
                            <View style={[styles.buttonGroup, { flexWrap: 'wrap' }]}>
                                {(['multiplication', 'division', 'addition', 'subtraction'] as OperationType[]).map((type) => (
                                    <TouchableOpacity
                                        key={type}
                                        style={[
                                            styles.optionButton, 
                                            operationType === type && {
                                                backgroundColor: PremiumTheme.colors.primary,
                                                borderColor: PremiumTheme.colors.primary,
                                            }
                                        ]}
                                        onPress={() => setOperationType(type)}
                                        activeOpacity={0.7}
                                    >
                                        <Text style={[
                                            styles.optionButtonText, 
                                            operationType === type && { color: '#FFFFFF', fontWeight: '700' }
                                        ]}>
                                            {t(`speed_drills.${type}`)}
                                        </Text>
                                    </TouchableOpacity>
                                ))}
                            </View>
                        </View>

                        {/* Bouton Start avec gradient BLEU - Premium iPhone */}
                        <TouchableOpacity 
                            onPress={startGame}
                            activeOpacity={0.8}
                        >
                            <LinearGradient
                                colors={['#4F46E5', '#6366F1']}
                                start={{ x: 0, y: 0 }}
                                end={{ x: 1, y: 0 }}
                                style={{
                                    paddingVertical: isIPhone ? 16 : 18,
                                    borderRadius: isIPhone ? 14 : 16,
                                    alignItems: 'center',
                                    flexDirection: 'row',
                                    justifyContent: 'center',
                                    gap: 8,
                                    shadowColor: '#4F46E5',
                                    shadowOffset: { width: 0, height: isIPhone ? 4 : 6 },
                                    shadowOpacity: 0.3,
                                    shadowRadius: isIPhone ? 10 : 12,
                                    elevation: 6,
                                }}
                            >
                                <Ionicons name="flash" size={isIPhone ? 18 : 20} color="#FFFFFF" />
                                <Text style={{ 
                                    fontSize: isIPhone ? 16 : 18,
                                    fontWeight: isIPhone ? undefined : '700',
                                    fontFamily: isIPhone ? 'PlusJakartaSans_700Bold' : undefined,
                                    color: '#FFFFFF',
                                }}>
                                    {t('speed_drills.start_button')}
                                </Text>
                            </LinearGradient>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </SafeAreaView>
        );
    }

    // Écran de jeu avec timer circulaire et gradients premium
    if (gameState === 'playing') {
        const currentQuestion = questions[currentQuestionIndex];
        const progress = timeLeft / 60;
        
        // LAYOUT iPad PAYSAGE
        // iPad (paysage ET portrait)
        const isIPad = isIPadLandscape || isIPadPortrait;
        if (isIPad) {
        return (
                <SafeAreaView style={[styles.safeArea, { backgroundColor: '#F8FAFC' }]}>
                <ConfettiAnimation active={showConfetti} count={60} duration={2500} />
                    <View style={{ flex: 1, flexDirection: 'row', padding: 32, gap: 32 }}>
                        {/* Colonne gauche - Timer et Score */}
                        <View style={{ 
                            width: 280,
                            backgroundColor: '#FFFFFF',
                            borderRadius: 28,
                            padding: 32,
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            shadowColor: '#6366F1',
                            shadowOffset: { width: 0, height: 8 },
                            shadowOpacity: 0.1,
                            shadowRadius: 24,
                            elevation: 8
                        }}>
                            {/* Badge Question */}
                            <View style={{
                                backgroundColor: '#4F46E5',
                                paddingHorizontal: 24,
                                paddingVertical: 12,
                                borderRadius: 30
                            }}>
                                <Text style={{ 
                                    fontSize: 18, 
                                    fontFamily: 'PlusJakartaSans_700Bold', 
                                    color: '#FFFFFF' 
                                }}>
                                    {currentQuestionIndex + 1} / {questions.length}
                                </Text>
                            </View>

                            {/* Timer */}
                            <View style={{ alignItems: 'center' }}>
                                <CircularTimer
                                    duration={60}
                                    size={180}
                                    progress={progress}
                                    timeLeft={timeLeft}
                                    strokeWidth={14}
                                    showTime
                                />
                            </View>

                            {/* Score */}
                            <View style={{ 
                                backgroundColor: '#D1FAE5', 
                                paddingHorizontal: 28, 
                                paddingVertical: 16, 
                                borderRadius: 16,
                                flexDirection: 'row',
                                alignItems: 'center'
                            }}>
                                <Ionicons name="checkmark-circle" size={28} color="#059669" style={{ marginRight: 10 }} />
                                <Text style={{ 
                                    fontSize: 20, 
                                    fontFamily: 'PlusJakartaSans_700Bold', 
                                    color: '#065F46' 
                                }}>
                                    {correctAnswers} {t('speed_drills.correct') || 'bonnes réponses'}
                                </Text>
                            </View>
                        </View>

                        {/* Colonne droite - Question et Réponse */}
                        <View style={{ 
                            flex: 1,
                            backgroundColor: '#FFFFFF',
                            borderRadius: 28,
                            padding: 48,
                            justifyContent: 'center',
                            alignItems: 'center',
                            shadowColor: '#000',
                            shadowOffset: { width: 0, height: 8 },
                            shadowOpacity: 0.08,
                            shadowRadius: 24,
                            elevation: 8
                        }}>
                            {/* Question */}
                            <Animatable.View 
                                key={currentQuestionIndex} 
                                animation="fadeInUp" 
                                duration={400}
                                style={{ marginBottom: 48 }}
                            >
                                <Text style={{ 
                                    fontSize: 72, 
                                    fontFamily: 'PlusJakartaSans_800ExtraBold', 
                                    color: '#1F2937',
                                    textAlign: 'center'
                                }}>
                                    {currentQuestion.num1} {getOperationSymbol(currentQuestion.operation)} {currentQuestion.num2} = ?
                                </Text>
                            </Animatable.View>

                            {/* Input */}
                            <View style={{ width: '100%', maxWidth: 500, alignItems: 'center' }}>
                                <Text style={{ 
                                    fontSize: 18, 
                                    fontFamily: 'PlusJakartaSans_600SemiBold', 
                                    color: '#6B7280',
                                    marginBottom: 16
                                }}>
                                    {t('speed_drills.your_answer')}
                                </Text>
                                <TextInput
                                    ref={inputRef}
                                    style={{
                                        width: '100%',
                                        height: 80,
                                        borderWidth: 3,
                                        borderColor: feedback === 'correct' ? '#10B981' : feedback === 'incorrect' ? '#EF4444' : '#E5E7EB',
                                        borderRadius: 20,
                                        fontSize: 48,
                                        fontFamily: 'PlusJakartaSans_700Bold',
                                        textAlign: 'center',
                                        backgroundColor: feedback === 'correct' ? '#ECFDF5' : feedback === 'incorrect' ? '#FEF2F2' : '#F9FAFB',
                                        color: '#1F2937'
                                    }}
                                    value={userAnswer}
                                    onChangeText={setUserAnswer}
                                    keyboardType="numeric"
                                    placeholder="..."
                                    placeholderTextColor="#9CA3AF"
                                    autoFocus
                                    editable={!feedback}
                                    onSubmitEditing={submitAnswer}
                                />
                                
                                {feedback && (
                                    <Animatable.View 
                                        animation={feedback === 'correct' ? 'bounceIn' : 'shake'}
                                        style={{ 
                                            flexDirection: 'row', 
                                            alignItems: 'center', 
                                            marginTop: 16,
                                            backgroundColor: feedback === 'correct' ? '#D1FAE5' : '#FEE2E2',
                                            paddingHorizontal: 20,
                                            paddingVertical: 12,
                                            borderRadius: 12
                                        }}
                                    >
                                        <Ionicons 
                                            name={feedback === 'correct' ? 'checkmark-circle' : 'close-circle'} 
                                            size={28} 
                                            color={feedback === 'correct' ? '#059669' : '#DC2626'} 
                                            style={{ marginRight: 10 }}
                                        />
                                        <Text style={{ 
                                            fontSize: 20, 
                                            fontFamily: 'PlusJakartaSans_700Bold', 
                                            color: feedback === 'correct' ? '#065F46' : '#991B1B'
                                        }}>
                                            {t(`speed_drills.${feedback}`)}
                                        </Text>
                                    </Animatable.View>
                                )}
                            </View>

                            {/* Bouton Valider */}
                            <TouchableOpacity
                                style={{ width: '100%', maxWidth: 500, marginTop: 32, opacity: feedback ? 0.6 : 1 }}
                                onPress={submitAnswer}
                                disabled={!!feedback}
                                activeOpacity={0.8}
                            >
                                <LinearGradient
                                    colors={feedback ? ['#9CA3AF', '#6B7280'] : ['#6366F1', '#8B5CF6']}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 1 }}
                                    style={{
                                        paddingVertical: 22,
                                        borderRadius: 20,
                                        alignItems: 'center',
                                        flexDirection: 'row',
                                        justifyContent: 'center'
                                    }}
                                >
                                    <Ionicons 
                                        name={feedback ? 'hourglass' : 'checkmark-done'} 
                                        size={26} 
                                        color="#FFFFFF" 
                                        style={{ marginRight: 12 }} 
                                    />
                                    <Text style={{ 
                                        fontSize: 20, 
                                        fontFamily: 'PlusJakartaSans_700Bold', 
                                        color: '#FFFFFF' 
                                    }}>
                                        {feedback ? t('speed_drills.wait') || 'Patientez...' : t('speed_drills.submit_answer')}
                                    </Text>
                                </LinearGradient>
                            </TouchableOpacity>
                        </View>
                    </View>
                </SafeAreaView>
            );
        }
        
        // LAYOUT MOBILE (Premium iPhone)
        return (
            <SafeAreaView style={[styles.safeArea, isIPhone && { backgroundColor: '#F9FAFB' }]}>
                <ConfettiAnimation active={showConfetti} count={60} duration={2500} />
                <View style={[styles.container, isIPhone && { paddingHorizontal: 18 }]}>
                    {/* Header avec compteur de questions */}
                    <Animatable.View animation="fadeInDown" style={[styles.gameHeader, isIPhone && { marginBottom: 16 }]}>
                        <View style={[
                            styles.questionBadge, 
                            isIPhone && { 
                                backgroundColor: '#EEF2FF', 
                                borderRadius: 10, 
                                paddingHorizontal: 12, 
                                paddingVertical: 6,
                                borderWidth: 1,
                                borderColor: '#C7D2FE',
                            }
                        ]}>
                            <Text style={[
                                styles.questionBadgeText, 
                                isIPhone && { 
                                    fontFamily: 'PlusJakartaSans_700Bold', 
                                    fontSize: 13, 
                                    color: '#4F46E5' 
                                }
                            ]}>
                                {currentQuestionIndex + 1} / {questions.length}
                            </Text>
                        </View>
                    </Animatable.View>

                    {/* Timer circulaire au centre */}
                    <Animatable.View animation="zoomIn" delay={200}>
                        <CircularTimer
                            duration={60}
                            size={isIPhone ? 120 : 140}
                            progress={progress}
                            timeLeft={timeLeft}
                            strokeWidth={isIPhone ? 8 : 10}
                            showTime
                        />
                    </Animatable.View>

                    {/* Question avec animation */}
                    <Animatable.View 
                        key={currentQuestionIndex} 
                        animation="fadeInUp" 
                        duration={400}
                        style={[
                            styles.questionContainer, 
                            isIPhone && { 
                                backgroundColor: '#FFFFFF', 
                                borderRadius: 16, 
                                padding: 20, 
                                marginVertical: 16,
                                shadowColor: '#64748B',
                                shadowOffset: { width: 0, height: 2 },
                                shadowOpacity: 0.06,
                                shadowRadius: 8,
                                elevation: 2,
                            }
                        ]}
                    >
                        <Text style={[
                            styles.questionText, 
                            isIPhone && { 
                                fontFamily: 'PlusJakartaSans_800ExtraBold', 
                                fontSize: 42, 
                                color: '#1F2937' 
                            }
                        ]}>
                            {currentQuestion.num1} {getOperationSymbol(currentQuestion.operation)} {currentQuestion.num2} = ?
                        </Text>
                    </Animatable.View>

                    {/* Input avec feedback visuel */}
                    <View style={[styles.answerContainer, isIPhone && { marginBottom: 16 }]}>
                        <Text style={[
                            styles.answerLabel, 
                            isIPhone && { fontFamily: 'PlusJakartaSans_600SemiBold', fontSize: 13, color: '#64748B' }
                        ]}>
                            {t('speed_drills.your_answer')}
                        </Text>
                        <TextInput
                            ref={inputRef}
                            style={[
                                styles.answerInput, 
                                isIPhone && { 
                                    borderRadius: 14, 
                                    fontSize: 28, 
                                    fontFamily: 'PlusJakartaSans_700Bold',
                                    borderWidth: 2,
                                    borderColor: '#E2E8F0',
                                    height: 60,
                                },
                                feedback === 'correct' && styles.answerInputCorrect, 
                                feedback === 'incorrect' && styles.answerInputIncorrect
                            ]}
                            value={userAnswer}
                            onChangeText={setUserAnswer}
                            keyboardType="numeric"
                            placeholder="..."
                            autoFocus
                            editable={!feedback}
                            onSubmitEditing={submitAnswer}
                        />
                        {feedback && (
                            <Animatable.Text 
                                animation={feedback === 'correct' ? 'bounceIn' : 'shake'}
                                style={[
                                    styles.feedbackText, 
                                    isIPhone && { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 14 },
                                    feedback === 'correct' ? styles.feedbackCorrect : styles.feedbackIncorrect
                                ]}
                            >
                                {feedback === 'correct' ? '✅ ' : '❌ '}{t(`speed_drills.${feedback}`)}
                            </Animatable.Text>
                        )}
                    </View>

                    {/* Bouton de soumission avec gradient */}
                    <TouchableOpacity
                        style={[styles.submitButton, feedback && styles.submitButtonDisabled]}
                        onPress={submitAnswer}
                        disabled={!!feedback}
                        activeOpacity={0.8}
                    >
                        <LinearGradient
                            colors={feedback ? ['#9CA3AF', '#6B7280'] : ['#4F46E5', '#6366F1']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 0 }}
                            style={[
                                styles.submitButtonGradient, 
                                isIPhone && { 
                                    borderRadius: 14, 
                                    paddingVertical: 14,
                                    flexDirection: 'row',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    gap: 8,
                                }
                            ]}
                        >
                            {isIPhone && <Ionicons name={feedback ? 'time' : 'checkmark'} size={18} color="#FFFFFF" />}
                            <Text style={[
                                styles.submitButtonText, 
                                isIPhone && { fontFamily: 'PlusJakartaSans_700Bold', fontSize: 15 }
                            ]}>
                                {feedback ? t('speed_drills.wait') || 'Patientez...' : t('speed_drills.submit_answer')}
                            </Text>
                        </LinearGradient>
                    </TouchableOpacity>

                    {/* Barre de score */}
                    <View style={styles.scoreBar}>
                        <Text style={styles.scoreText}>✅ {t('speed_drills.correct_answers', { count: correctAnswers })}</Text>
                    </View>
                </View>
            </SafeAreaView>
        );
    }

    // Écran de revue pédagogique
    if (gameState === 'review') {
        return (
            <SafeAreaView style={styles.safeArea}>
                <ScrollView contentContainerStyle={styles.scrollContent}>
                    <View style={styles.container}>
                        <Text style={styles.resultsTitle}>{t('speed_drills.review_title')}</Text>
                        <Text style={styles.resultsSubtitle}>{t('speed_drills.review_subtitle')}</Text>

                        {mistakes.length === 0 ? (
                            <Text style={styles.noMistakesText}>{t('speed_drills.no_mistakes')}</Text>
                        ) : (
                            <View style={styles.mistakesContainer}>
                                {mistakes.map((mistake, index) => (
                                    <View key={index} style={styles.mistakeCard}>
                                        <Text style={styles.mistakeHeader}>
                                            Question {mistake.questionNumber}
                                        </Text>
                                        <Text style={styles.mistakeQuestion}>
                                            {mistake.question.num1} {getOperationSymbol(mistake.question.operation)} {mistake.question.num2} = ?
                                        </Text>
                                        <View style={styles.mistakeAnswers}>
                                            <Text style={styles.mistakeUserAnswer}>
                                                {t('speed_drills.your_answer_was')}: {mistake.userAnswer} ❌
                                            </Text>
                                            <Text style={styles.mistakeCorrectAnswer}>
                                                {t('speed_drills.correct_answer_is')}: {mistake.question.answer} ✅
                                            </Text>
                                        </View>
                                        <View style={styles.hintBox}>
                                            <Text style={styles.hintTitle}>{t('speed_drills.calculation_hint')}</Text>
                                            <Text style={styles.hintText}>{generateHint(mistake.question)}</Text>
                                        </View>
                                    </View>
                                ))}
                            </View>
                        )}

                        <TouchableOpacity style={styles.backButton} onPress={() => setGameState('results')}>
                            <Text style={styles.backButtonText}>{t('speed_drills.back_to_results')}</Text>
                        </TouchableOpacity>
                    </View>
                </ScrollView>
            </SafeAreaView>
        );
    }

    // Écran de résultats
    const accuracy = questions.length > 0 ? Math.round((correctAnswers / questions.length) * 100) : 0;
    const timeTaken = startTime && endTime ? Math.round((endTime - startTime) / 1000) : 60;
    
    // Message de la mascotte basé sur les performances
    const performanceMessage = getMascotMessageForPerformance(accuracy, timeTaken);

    // Couleur selon le score
    const getScoreColor = () => {
        if (accuracy >= 80) return '#10B981';
        if (accuracy >= 60) return '#F59E0B';
        return '#EF4444';
    };

    // LAYOUT iPad PAYSAGE
    if (isIPadLandscape) {
        return (
            <SafeAreaView style={[styles.safeArea, { backgroundColor: '#F8FAFC' }]}>
                <ConfettiAnimation active={showConfetti} count={60} duration={2500} />
                <View style={{ flex: 1, flexDirection: 'row', padding: 32, gap: 32 }}>
                    {/* Colonne gauche - Mascotte et Message */}
                    <View style={{ 
                        flex: 1,
                        backgroundColor: '#FFFFFF',
                        borderRadius: 28,
                        padding: 40,
                        alignItems: 'center',
                        justifyContent: 'center',
                        shadowColor: '#6366F1',
                        shadowOffset: { width: 0, height: 8 },
                        shadowOpacity: 0.1,
                        shadowRadius: 24,
                        elevation: 8
                    }}>
                        <Mascot 
                            mood={performanceMessage.mood}
                            message={performanceMessage.message}
                            size="large"
                            showBubble={true}
                            animated={true}
                        />
                        
                        <View style={{ marginTop: 32, alignItems: 'center' }}>
                            <Text style={{ 
                                fontSize: 36, 
                                fontFamily: 'PlusJakartaSans_800ExtraBold', 
                                color: '#1F2937',
                                marginBottom: 12
                            }}>
                                {t('speed_drills.game_over')}
                            </Text>
                            <Text style={{ 
                                fontSize: 20, 
                                fontFamily: 'PlusJakartaSans_500Medium', 
                                color: '#6B7280'
                            }}>
                                {t('speed_drills.results_title')}
                            </Text>
                        </View>
                    </View>

                    {/* Colonne droite - Stats et Boutons */}
                    <View style={{ 
                        flex: 1,
                        backgroundColor: '#FFFFFF',
                        borderRadius: 28,
                        padding: 40,
                        shadowColor: '#000',
                        shadowOffset: { width: 0, height: 8 },
                        shadowOpacity: 0.08,
                        shadowRadius: 24,
                        elevation: 8
                    }}>
                        {/* Stats en grille */}
                        <View style={{ flexDirection: 'row', gap: 20, marginBottom: 36 }}>
                            {/* Score */}
                            <View style={{ 
                                flex: 1,
                                backgroundColor: '#F0FDF4',
                                borderRadius: 20,
                                padding: 24,
                                alignItems: 'center',
                                borderWidth: 2,
                                borderColor: '#BBF7D0'
                            }}>
                                <Ionicons name="checkmark-circle" size={40} color="#10B981" />
                                <Text style={{ 
                                    fontSize: 42, 
                                    fontFamily: 'PlusJakartaSans_800ExtraBold', 
                                    color: '#065F46',
                                    marginTop: 12
                                }}>
                                    {correctAnswers}/{questions.length}
                                </Text>
                                <Text style={{ 
                                    fontSize: 16, 
                                    fontFamily: 'PlusJakartaSans_500Medium', 
                                    color: '#059669'
                                }}>
                                    Score
                                </Text>
                            </View>

                            {/* Précision */}
                            <View style={{ 
                                flex: 1,
                                backgroundColor: accuracy >= 80 ? '#F0FDF4' : accuracy >= 60 ? '#FFFBEB' : '#FEF2F2',
                                borderRadius: 20,
                                padding: 24,
                                alignItems: 'center',
                                borderWidth: 2,
                                borderColor: accuracy >= 80 ? '#BBF7D0' : accuracy >= 60 ? '#FDE68A' : '#FECACA'
                            }}>
                                <Ionicons name="analytics" size={40} color={getScoreColor()} />
                                <Text style={{ 
                                    fontSize: 42, 
                                    fontFamily: 'PlusJakartaSans_800ExtraBold', 
                                    color: getScoreColor(),
                                    marginTop: 12
                                }}>
                                    {accuracy}%
                                </Text>
                                <Text style={{ 
                                    fontSize: 16, 
                                    fontFamily: 'PlusJakartaSans_500Medium', 
                                    color: getScoreColor()
                                }}>
                                    Précision
                                </Text>
                            </View>

                            {/* Temps */}
                            <View style={{ 
                                flex: 1,
                                backgroundColor: '#EEF2FF',
                                borderRadius: 20,
                                padding: 24,
                                alignItems: 'center',
                                borderWidth: 2,
                                borderColor: '#C7D2FE'
                            }}>
                                <Ionicons name="time" size={40} color="#6366F1" />
                                <Text style={{ 
                                    fontSize: 42, 
                                    fontFamily: 'PlusJakartaSans_800ExtraBold', 
                                    color: '#4338CA',
                                    marginTop: 12
                                }}>
                                    {timeTaken}s
                                </Text>
                                <Text style={{ 
                                    fontSize: 16, 
                                    fontFamily: 'PlusJakartaSans_500Medium', 
                                    color: '#6366F1'
                                }}>
                                    Temps
                                </Text>
                            </View>
                        </View>

                        {/* Boutons */}
                        <View style={{ gap: 16, marginTop: 'auto' }}>
                            {mistakes.length > 0 && (
                                <TouchableOpacity 
                                    onPress={() => setGameState('review')}
                                    style={{
                                        backgroundColor: '#FEF3C7',
                                        paddingVertical: 20,
                                        borderRadius: 16,
                                        alignItems: 'center',
                                        borderWidth: 2,
                                        borderColor: '#FDE68A'
                                    }}
                                >
                                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                                        <Ionicons name="school" size={24} color="#D97706" style={{ marginRight: 10 }} />
                                        <Text style={{ fontSize: 18, fontFamily: 'PlusJakartaSans_700Bold', color: '#92400E' }}>
                                            {t('speed_drills.review_button')}
                                        </Text>
                                    </View>
                                    <Text style={{ fontSize: 14, fontFamily: 'PlusJakartaSans_500Medium', color: '#B45309', marginTop: 4 }}>
                                        {t('speed_drills.mistakes_count', { count: mistakes.length })}
                                    </Text>
                                </TouchableOpacity>
                            )}
                            
                            <TouchableOpacity onPress={startGame}>
                                <LinearGradient
                                    colors={['#F97316', '#EA580C']}
                                    start={{ x: 0, y: 0 }}
                                    end={{ x: 1, y: 1 }}
                                    style={{
                                        paddingVertical: 20,
                                        borderRadius: 16,
                                        alignItems: 'center',
                                        flexDirection: 'row',
                                        justifyContent: 'center'
                                    }}
                                >
                                    <Ionicons name="refresh" size={24} color="#FFFFFF" style={{ marginRight: 10 }} />
                                    <Text style={{ fontSize: 18, fontFamily: 'PlusJakartaSans_700Bold', color: '#FFFFFF' }}>
                                        {t('speed_drills.play_again')}
                                    </Text>
                                </LinearGradient>
                            </TouchableOpacity>
                            
                            <TouchableOpacity 
                                onPress={() => navigation.goBack()}
                                style={{
                                    backgroundColor: '#F1F5F9',
                                    paddingVertical: 18,
                                    borderRadius: 16,
                                    alignItems: 'center',
                                    flexDirection: 'row',
                                    justifyContent: 'center'
                                }}
                            >
                                <Ionicons name="arrow-back" size={22} color="#64748B" style={{ marginRight: 10 }} />
                                <Text style={{ fontSize: 16, fontFamily: 'PlusJakartaSans_600SemiBold', color: '#64748B' }}>
                                    {t('speed_drills.back_to_dashboard')}
                                </Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                </View>
            </SafeAreaView>
        );
    }

    // LAYOUT MOBILE (original)
    return (
        <SafeAreaView style={styles.safeArea}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.container}>
                    {/* Mascotte pour feedback des résultats */}
                    <Mascot 
                        mood={performanceMessage.mood}
                        message={performanceMessage.message}
                        size="medium"
                        showBubble={true}
                        animated={true}
                    />
                    
                    <Text style={styles.resultsTitle}>{t('speed_drills.game_over')}</Text>
                    <Text style={styles.resultsSubtitle}>{t('speed_drills.results_title')}</Text>

                    <View style={styles.resultsContainer}>
                        <View style={styles.resultItem}>
                            <Text style={styles.resultLabel}>{t('speed_drills.score', { correct: correctAnswers, total: questions.length })}</Text>
                        </View>
                        <View style={styles.resultItem}>
                            <Text style={styles.resultLabel}>{t('speed_drills.accuracy', { percent: accuracy })}</Text>
                        </View>
                        <View style={styles.resultItem}>
                            <Text style={styles.resultLabel}>{t('speed_drills.time_taken', { seconds: timeTaken })}</Text>
                        </View>
                    </View>

                    <View style={styles.resultsButtons}>
                        {mistakes.length > 0 && (
                            <TouchableOpacity style={styles.reviewButton} onPress={() => setGameState('review')}>
                                <Text style={styles.reviewButtonText}>{t('speed_drills.review_button')}</Text>
                                <Text style={styles.reviewButtonSubtext}>{t('speed_drills.mistakes_count', { count: mistakes.length })}</Text>
                            </TouchableOpacity>
                        )}
                        <TouchableOpacity style={styles.playAgainButton} onPress={startGame}>
                            <Text style={styles.playAgainButtonText}>{t('speed_drills.play_again')}</Text>
                        </TouchableOpacity>
                        <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
                            <Text style={styles.backButtonText}>{t('speed_drills.back_to_dashboard')}</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </ScrollView>
        </SafeAreaView>
    );
};

const styles = StyleSheet.create({
    safeArea: { flex: 1, backgroundColor: PremiumTheme.colors.lightGray },
    scrollContent: {
        padding: isWeb ? 40 : 20,
        alignItems: 'center',
        justifyContent: 'center', // Centrage vertical
        flexGrow: 1,
    },
    container: {
        width: isWeb ? Math.min(width * 0.9, MAX_WIDTH) : '100%',
        alignSelf: 'center', // Centrage horizontal explicite
        backgroundColor: PremiumTheme.colors.white,
        borderRadius: isWeb ? PremiumTheme.borderRadius.xlarge : PremiumTheme.borderRadius.large,
        padding: isWeb ? 40 : 20,
        // Ombres cross-platform
        ...(isWeb 
            ? { boxShadow: '0 4px 12px rgba(0, 0, 0, 0.12)' }
            : {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.12,
                shadowRadius: 12,
                elevation: 6,
            }
        ),
    },
    header: {
        fontSize: PremiumTheme.typography.fontSize.display,
        fontWeight: PremiumTheme.typography.fontWeight.bold,
        color: PremiumTheme.colors.darkGray,
        marginBottom: PremiumTheme.spacing.sm,
        textAlign: 'center',
    },
    description: {
        fontSize: PremiumTheme.typography.fontSize.lg,
        color: PremiumTheme.colors.gray,
        marginBottom: PremiumTheme.spacing.xl,
        textAlign: 'center',
        paddingBottom: PremiumTheme.spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(0, 0, 0, 0.06)',
    },
    sectionTitle: {
        fontSize: PremiumTheme.typography.fontSize.xl,
        fontWeight: PremiumTheme.typography.fontWeight.bold,
        color: PremiumTheme.colors.darkGray,
        marginTop: PremiumTheme.spacing.lg,
        marginBottom: PremiumTheme.spacing.md,
    },
    buttonGroup: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: PremiumTheme.spacing.sm,
        marginBottom: PremiumTheme.spacing.md,
    },
    optionButton: {
        paddingVertical: PremiumTheme.spacing.md,
        paddingHorizontal: PremiumTheme.spacing.lg,
        borderRadius: PremiumTheme.borderRadius.large,
        borderWidth: 2,
        borderColor: PremiumTheme.colors.gray,
        backgroundColor: PremiumTheme.colors.white,
    },
    optionButtonSelected: {
        borderColor: '#3B82F6', // Bleu indigo cohérent
        backgroundColor: '#EBF5FF',
    },
    optionButtonText: {
        fontSize: PremiumTheme.typography.fontSize.base,
        color: PremiumTheme.colors.gray,
        fontWeight: PremiumTheme.typography.fontWeight.semibold,
    },
    optionButtonTextSelected: {
        color: '#3B82F6', // Bleu indigo cohérent
        fontWeight: PremiumTheme.typography.fontWeight.bold,
    },
    startButton: {
        marginTop: PremiumTheme.spacing.xxxl,
        backgroundColor: '#3B82F6', // Bleu indigo cohérent
        paddingVertical: PremiumTheme.spacing.lg,
        borderRadius: PremiumTheme.borderRadius.large,
        alignItems: 'center',
        // Ombres cross-platform
        ...(isWeb 
            ? { boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)' }
            : {
                shadowColor: '#3B82F6',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.3,
                shadowRadius: 12,
                elevation: 6,
            }
        ),
    },
    startButtonText: {
        fontSize: PremiumTheme.typography.fontSize.xl,
        fontWeight: PremiumTheme.typography.fontWeight.bold,
        color: PremiumTheme.colors.white,
    },
    gameHeader: {
        flexDirection: 'row',
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: PremiumTheme.spacing.xl,
    },
    questionBadge: {
        backgroundColor: '#3B82F6', // Bleu indigo cohérent
        paddingHorizontal: PremiumTheme.spacing.lg,
        paddingVertical: PremiumTheme.spacing.sm,
        borderRadius: PremiumTheme.borderRadius.full,
    },
    questionBadgeText: {
        fontSize: PremiumTheme.typography.fontSize.base,
        fontWeight: PremiumTheme.typography.fontWeight.bold,
        color: PremiumTheme.colors.white,
    },
    questionContainer: {
        alignItems: 'center',
        marginVertical: PremiumTheme.spacing.xxxl,
    },
    questionText: {
        fontSize: isWeb ? 48 : 36,
        fontWeight: PremiumTheme.typography.fontWeight.bold,
        color: PremiumTheme.colors.darkGray,
    },
    answerContainer: {
        alignItems: 'center',
        marginBottom: PremiumTheme.spacing.xl,
    },
    answerLabel: {
        fontSize: PremiumTheme.typography.fontSize.lg,
        fontWeight: PremiumTheme.typography.fontWeight.semibold,
        color: PremiumTheme.colors.gray,
        marginBottom: PremiumTheme.spacing.sm,
    },
    answerInput: {
        width: '80%',
        height: 60,
        borderWidth: 2,
        borderColor: PremiumTheme.colors.gray,
        borderRadius: PremiumTheme.borderRadius.large,
        fontSize: isWeb ? 32 : 24,
        textAlign: 'center',
        backgroundColor: PremiumTheme.colors.white,
        fontWeight: PremiumTheme.typography.fontWeight.semibold,
    },
    answerInputCorrect: {
        borderColor: PremiumTheme.colors.green,
        backgroundColor: '#ECFDF5',
    },
    answerInputIncorrect: {
        borderColor: PremiumTheme.colors.red,
        backgroundColor: '#FEF2F2',
    },
    feedbackText: {
        marginTop: PremiumTheme.spacing.sm,
        fontSize: PremiumTheme.typography.fontSize.lg,
        fontWeight: PremiumTheme.typography.fontWeight.bold,
    },
    feedbackCorrect: {
        color: PremiumTheme.colors.green,
    },
    feedbackIncorrect: {
        color: PremiumTheme.colors.red,
    },
    submitButton: {
        borderRadius: PremiumTheme.borderRadius.large,
        overflow: 'hidden',
        marginBottom: PremiumTheme.spacing.lg,
    },
    submitButtonGradient: {
        paddingVertical: PremiumTheme.spacing.lg,
        alignItems: 'center',
    },
    submitButtonDisabled: {
        opacity: 0.6,
    },
    submitButtonText: {
        fontSize: PremiumTheme.typography.fontSize.xl,
        fontWeight: PremiumTheme.typography.fontWeight.bold,
        color: PremiumTheme.colors.white,
    },
    scoreBar: {
        alignItems: 'center',
        paddingTop: PremiumTheme.spacing.lg,
        borderTopWidth: 1,
        borderTopColor: 'rgba(0, 0, 0, 0.06)',
    },
    scoreText: {
        fontSize: PremiumTheme.typography.fontSize.lg,
        fontWeight: PremiumTheme.typography.fontWeight.semibold,
        color: PremiumTheme.colors.green,
    },
    resultsTitle: {
        fontSize: isWeb ? PremiumTheme.typography.fontSize.display : PremiumTheme.typography.fontSize.xxxl,
        fontWeight: PremiumTheme.typography.fontWeight.bold,
        color: PremiumTheme.colors.darkGray,
        textAlign: 'center',
        marginBottom: PremiumTheme.spacing.sm,
    },
    resultsSubtitle: {
        fontSize: isWeb ? PremiumTheme.typography.fontSize.xxl : PremiumTheme.typography.fontSize.xl,
        fontWeight: PremiumTheme.typography.fontWeight.semibold,
        color: PremiumTheme.colors.gray,
        textAlign: 'center',
        marginBottom: PremiumTheme.spacing.xxxl,
    },
    resultsContainer: {
        backgroundColor: PremiumTheme.colors.lightGray,
        borderRadius: PremiumTheme.borderRadius.large,
        padding: PremiumTheme.spacing.xl,
        marginBottom: PremiumTheme.spacing.xxxl,
    },
    resultItem: {
        paddingVertical: PremiumTheme.spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: 'rgba(0, 0, 0, 0.06)',
    },
    resultLabel: {
        fontSize: isWeb ? PremiumTheme.typography.fontSize.xl : PremiumTheme.typography.fontSize.lg,
        fontWeight: PremiumTheme.typography.fontWeight.semibold,
        color: PremiumTheme.colors.darkGray,
        textAlign: 'center',
    },
    resultsButtons: {
        gap: PremiumTheme.spacing.md,
    },
    playAgainButton: {
        backgroundColor: PremiumTheme.colors.orange,
        paddingVertical: PremiumTheme.spacing.lg,
        borderRadius: PremiumTheme.borderRadius.large,
        alignItems: 'center',
    },
    playAgainButtonText: {
        fontSize: PremiumTheme.typography.fontSize.xl,
        fontWeight: PremiumTheme.typography.fontWeight.bold,
        color: PremiumTheme.colors.white,
    },
    backButton: {
        backgroundColor: PremiumTheme.colors.gray,
        paddingVertical: PremiumTheme.spacing.lg,
        borderRadius: PremiumTheme.borderRadius.large,
        alignItems: 'center',
    },
    backButtonText: {
        fontSize: PremiumTheme.typography.fontSize.lg,
        fontWeight: PremiumTheme.typography.fontWeight.semibold,
        color: PremiumTheme.colors.white,
    },
    reviewButton: {
        backgroundColor: PremiumTheme.colors.primary,
        paddingVertical: PremiumTheme.spacing.lg,
        borderRadius: PremiumTheme.borderRadius.large,
        alignItems: 'center',
        marginBottom: PremiumTheme.spacing.sm,
    },
    reviewButtonText: {
        fontSize: PremiumTheme.typography.fontSize.xl,
        fontWeight: PremiumTheme.typography.fontWeight.bold,
        color: PremiumTheme.colors.white,
    },
    reviewButtonSubtext: {
        fontSize: PremiumTheme.typography.fontSize.sm,
        fontWeight: PremiumTheme.typography.fontWeight.normal,
        color: PremiumTheme.colors.white,
        marginTop: 5,
        opacity: 0.9,
    },
    mistakesContainer: {
        marginBottom: PremiumTheme.spacing.xxxl,
    },
    mistakeCard: {
        backgroundColor: '#FEF2F2',
        borderRadius: PremiumTheme.borderRadius.large,
        padding: PremiumTheme.spacing.xl,
        marginBottom: PremiumTheme.spacing.md,
        borderLeftWidth: 4,
        borderLeftColor: PremiumTheme.colors.red,
    },
    mistakeHeader: {
        fontSize: PremiumTheme.typography.fontSize.base,
        fontWeight: PremiumTheme.typography.fontWeight.bold,
        color: '#991B1B',
        marginBottom: PremiumTheme.spacing.sm,
    },
    mistakeQuestion: {
        fontSize: isWeb ? PremiumTheme.typography.fontSize.xxl : PremiumTheme.typography.fontSize.xl,
        fontWeight: PremiumTheme.typography.fontWeight.bold,
        color: PremiumTheme.colors.darkGray,
        marginBottom: PremiumTheme.spacing.md,
        textAlign: 'center',
    },
    mistakeAnswers: {
        marginBottom: PremiumTheme.spacing.md,
    },
    mistakeUserAnswer: {
        fontSize: PremiumTheme.typography.fontSize.base,
        color: '#991B1B',
        marginBottom: 5,
    },
    mistakeCorrectAnswer: {
        fontSize: PremiumTheme.typography.fontSize.base,
        color: PremiumTheme.colors.green,
        fontWeight: PremiumTheme.typography.fontWeight.semibold,
    },
    hintBox: {
        backgroundColor: '#DBEAFE',
        borderRadius: PremiumTheme.borderRadius.medium,
        padding: PremiumTheme.spacing.md,
        borderLeftWidth: 3,
        borderLeftColor: PremiumTheme.colors.primary,
    },
    hintTitle: {
        fontSize: PremiumTheme.typography.fontSize.base,
        fontWeight: PremiumTheme.typography.fontWeight.bold,
        color: '#1E40AF',
        marginBottom: PremiumTheme.spacing.sm,
    },
    hintText: {
        fontSize: PremiumTheme.typography.fontSize.sm,
        color: PremiumTheme.colors.darkGray,
        fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
        lineHeight: 20,
    },
    noMistakesText: {
        fontSize: isWeb ? PremiumTheme.typography.fontSize.xxl : PremiumTheme.typography.fontSize.xl,
        fontWeight: PremiumTheme.typography.fontWeight.semibold,
        color: PremiumTheme.colors.green,
        textAlign: 'center',
        marginVertical: 40,
    },
});

export default SpeedDrillScreen;

