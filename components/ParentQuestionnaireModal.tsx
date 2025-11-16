import React, { useState } from 'react';
import { Modal, View, Text, StyleSheet, ScrollView, TextInput, TouchableOpacity, Alert } from 'react-native';
import { saveParentQuestionnaire, ChildProfile } from '../services/dataService';

interface ParentQuestionnaireModalProps {
    visible: boolean;
    explorerId: string;
    explorerName: string;
    onComplete: () => void;
    onSkip: () => void;
}

const ParentQuestionnaireModal: React.FC<ParentQuestionnaireModalProps> = ({
    visible,
    explorerId,
    explorerName,
    onComplete,
    onSkip,
}) => {
    const [bestFriend, setBestFriend] = useState('');
    const [favoriteActivity, setFavoriteActivity] = useState('');
    const [favoriteGame, setFavoriteGame] = useState('');
    const [addictionType, setAddictionType] = useState('');
    const [addictionDetail, setAddictionDetail] = useState('');
    const [mainStrength, setMainStrength] = useState('');
    const [mainChallenge1, setMainChallenge1] = useState('');
    const [mainChallenge2, setMainChallenge2] = useState('');
    const [parentGoal1, setParentGoal1] = useState('');
    const [parentGoal2, setParentGoal2] = useState('');
    const [siblingName, setSiblingName] = useState('');
    const [siblingAge, setSiblingAge] = useState('');
    const [parentNotes, setParentNotes] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async () => {
        setSubmitting(true);
        try {
            const data: Partial<ChildProfile> = {
                best_friend: bestFriend.trim() || undefined,
                favorite_activity: favoriteActivity.trim() || undefined,
                favorite_game: favoriteGame.trim() || undefined,
                addiction_type: addictionType || undefined,
                addiction_detail: addictionDetail.trim() || undefined,
                main_strength: mainStrength || undefined,
                main_challenge_1: mainChallenge1 || undefined,
                main_challenge_2: mainChallenge2 || undefined,
                parent_goal_1: parentGoal1 || undefined,
                parent_goal_2: parentGoal2 || undefined,
                sibling_name: siblingName.trim() || undefined,
                sibling_age: siblingAge ? parseInt(siblingAge) : undefined,
                parent_notes: parentNotes.trim() || undefined,
            };

            const success = await saveParentQuestionnaire(explorerId, data);
            if (success) {
                Alert.alert('Merci !', 'Les défis seront personnalisés pour ' + explorerName);
                onComplete();
            } else {
                Alert.alert('Erreur', 'Impossible de sauvegarder');
            }
        } catch (error) {
            console.error('Erreur soumission:', error);
            Alert.alert('Erreur', 'Une erreur est survenue');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Modal visible={visible} animationType="slide" presentationStyle="pageSheet">
            <View style={styles.container}>
                <View style={styles.header}>
                    <Text style={styles.title}>Personnaliser pour {explorerName}</Text>
                    <Text style={styles.subtitle}>Optionnel - Vous pouvez le faire plus tard</Text>
                </View>

                <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
                    <View style={styles.section}>
                        <Text style={styles.question}>1. Prénom du meilleur ami ?</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Ex: Lucas"
                            value={bestFriend}
                            onChangeText={setBestFriend}
                        />
                    </View>

                    <View style={styles.section}>
                        <Text style={styles.question}>2. Activité préférée ?</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Ex: Football, Dessin"
                            value={favoriteActivity}
                            onChangeText={setFavoriteActivity}
                        />
                    </View>

                    <View style={styles.section}>
                        <Text style={styles.question}>3. Jeu préféré ?</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Ex: Fortnite, Minecraft"
                            value={favoriteGame}
                            onChangeText={setFavoriteGame}
                        />
                    </View>

                    <View style={styles.section}>
                        <Text style={styles.question}>4. Addiction ou usage excessif ?</Text>
                        <View style={styles.optionsRow}>
                            {['Jeux vidéo', 'TikTok', 'YouTube', 'Téléphone', 'Aucune'].map((opt) => (
                                <TouchableOpacity
                                    key={opt}
                                    style={[styles.optionButton, addictionType === opt && styles.optionSelected]}
                                    onPress={() => setAddictionType(opt)}
                                >
                                    <Text style={[styles.optionText, addictionType === opt && styles.optionTextSelected]}>
                                        {opt}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                        {addictionType && addictionType !== 'Aucune' && (
                            <TextInput
                                style={[styles.input, styles.inputSmall]}
                                placeholder="Précisez (ex: Fortnite)"
                                value={addictionDetail}
                                onChangeText={setAddictionDetail}
                            />
                        )}
                    </View>

                    <View style={styles.section}>
                        <Text style={styles.question}>5. Principal point fort ?</Text>
                        <View style={styles.optionsRow}>
                            {['Créativité', 'Leadership', 'Empathie', 'Curiosité', 'Persévérance'].map((opt) => (
                                <TouchableOpacity
                                    key={opt}
                                    style={[styles.optionButton, mainStrength === opt && styles.optionSelected]}
                                    onPress={() => setMainStrength(opt)}
                                >
                                    <Text style={[styles.optionText, mainStrength === opt && styles.optionTextSelected]}>
                                        {opt}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>

                    <View style={styles.section}>
                        <Text style={styles.question}>6. Défi comportemental principal ?</Text>
                        <View style={styles.optionsColumn}>
                            {['Timidité', 'Difficulté de concentration', 'Gestion colère', 'Addiction écrans', 'Difficulté sociale', 'Procrastination'].map((opt) => (
                                <TouchableOpacity
                                    key={opt}
                                    style={[styles.optionButtonWide, mainChallenge1 === opt && styles.optionSelected]}
                                    onPress={() => setMainChallenge1(opt)}
                                >
                                    <Text style={[styles.optionText, mainChallenge1 === opt && styles.optionTextSelected]}>
                                        {opt}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>

                    <View style={styles.section}>
                        <Text style={styles.question}>7. Défi secondaire ? (optionnel)</Text>
                        <View style={styles.optionsColumn}>
                            {['Timidité', 'Difficulté de concentration', 'Gestion colère', 'Difficulté sociale'].map((opt) => (
                                <TouchableOpacity
                                    key={opt}
                                    style={[styles.optionButtonWide, mainChallenge2 === opt && styles.optionSelected]}
                                    onPress={() => setMainChallenge2(opt)}
                                >
                                    <Text style={[styles.optionText, mainChallenge2 === opt && styles.optionTextSelected]}>
                                        {opt}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>

                    <View style={styles.section}>
                        <Text style={styles.question}>8. VOTRE objectif principal ?</Text>
                        <View style={styles.optionsColumn}>
                            {['Plus de confiance', 'Meilleures relations', 'Gestion émotions', 'Plus d\'autonomie', 'Réduire écrans'].map((opt) => (
                                <TouchableOpacity
                                    key={opt}
                                    style={[styles.optionButtonWide, parentGoal1 === opt && styles.optionSelected]}
                                    onPress={() => setParentGoal1(opt)}
                                >
                                    <Text style={[styles.optionText, parentGoal1 === opt && styles.optionTextSelected]}>
                                        {opt}
                                    </Text>
                                </TouchableOpacity>
                            ))}
                        </View>
                    </View>

                    <View style={styles.section}>
                        <Text style={styles.question}>9. Frère/Sœur ? (optionnel)</Text>
                        <TextInput
                            style={styles.input}
                            placeholder="Prénom"
                            value={siblingName}
                            onChangeText={setSiblingName}
                        />
                        <TextInput
                            style={[styles.input, styles.inputSmall]}
                            placeholder="Âge"
                            keyboardType="number-pad"
                            value={siblingAge}
                            onChangeText={setSiblingAge}
                        />
                    </View>

                    <View style={styles.section}>
                        <Text style={styles.question}>10. Notes libres (optionnel)</Text>
                        <TextInput
                            style={[styles.input, styles.inputMultiline]}
                            placeholder="Informations supplémentaires..."
                            multiline
                            numberOfLines={4}
                            value={parentNotes}
                            onChangeText={setParentNotes}
                        />
                    </View>
                </ScrollView>

                <View style={styles.footer}>
                    <TouchableOpacity style={styles.skipButton} onPress={onSkip}>
                        <Text style={styles.skipButtonText}>Plus tard</Text>
                    </TouchableOpacity>
                    <TouchableOpacity
                        style={[styles.submitButton, submitting && styles.submitButtonDisabled]}
                        onPress={handleSubmit}
                        disabled={submitting}
                    >
                        <Text style={styles.submitButtonText}>
                            {submitting ? 'Enregistrement...' : 'Valider'}
                        </Text>
                    </TouchableOpacity>
                </View>
            </View>
        </Modal>
    );
};

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#F9FAFB' },
    header: { padding: 20, backgroundColor: '#fff', borderBottomWidth: 1, borderBottomColor: '#E5E7EB' },
    title: { fontSize: 24, fontWeight: 'bold', color: '#1F2937' },
    subtitle: { fontSize: 14, color: '#6B7280', marginTop: 4 },
    scrollView: { flex: 1 },
    scrollContent: { padding: 20, paddingBottom: 40 },
    section: { marginBottom: 24 },
    question: { fontSize: 16, fontWeight: '600', color: '#1F2937', marginBottom: 12 },
    input: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 8, padding: 12, fontSize: 16 },
    inputSmall: { marginTop: 8 },
    inputMultiline: { height: 100, textAlignVertical: 'top' },
    optionsRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
    optionsColumn: { gap: 8 },
    optionButton: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 8, paddingVertical: 8, paddingHorizontal: 12 },
    optionButtonWide: { backgroundColor: '#fff', borderWidth: 1, borderColor: '#E5E7EB', borderRadius: 8, paddingVertical: 12, paddingHorizontal: 16 },
    optionSelected: { backgroundColor: '#4F46E5', borderColor: '#4F46E5' },
    optionText: { fontSize: 14, color: '#1F2937' },
    optionTextSelected: { color: '#fff', fontWeight: '600' },
    footer: { flexDirection: 'row', padding: 16, backgroundColor: '#fff', borderTopWidth: 1, borderTopColor: '#E5E7EB', gap: 12 },
    skipButton: { flex: 1, backgroundColor: '#E5E7EB', borderRadius: 8, padding: 16, alignItems: 'center' },
    skipButtonText: { fontSize: 16, fontWeight: '600', color: '#6B7280' },
    submitButton: { flex: 2, backgroundColor: '#4F46E5', borderRadius: 8, padding: 16, alignItems: 'center' },
    submitButtonDisabled: { backgroundColor: '#9CA3AF' },
    submitButtonText: { fontSize: 16, fontWeight: 'bold', color: '#fff' },
});

export default ParentQuestionnaireModal;

