// /components/RichTextRenderer.tsx
// Composant pour rendre du texte enrichi avec formatage automatique

import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import PremiumTheme from '../config/premiumTheme';

const isWeb = Platform.OS === 'web';

interface RichTextRendererProps {
    text: string;
    variant?: 'scenario' | 'instruction' | 'lesson' | 'briefing' | 'step';
}

const RichTextRenderer: React.FC<RichTextRendererProps> = ({ text, variant = 'instruction' }) => {
    if (!text) return null;

    // Parser le texte en sections
    const lines = text.split('\n').filter(line => line.trim());
    
    const renderLine = (line: string, index: number) => {
        const trimmedLine = line.trim();
        
        // Détecter les titres en gras (**Titre:**)
        if (trimmedLine.match(/^\*\*.*\*\*$/)) {
            const title = trimmedLine.replace(/\*\*/g, '');
            return (
                <Text key={index} style={styles.boldTitle}>
                    {title}
                </Text>
            );
        }
        
        // Détecter les sections avec emoji ✅ ou variations
        if (trimmedLine.startsWith('✅') || trimmedLine.startsWith('☑') || 
            trimmedLine.match(/^✅|^\*\*AUTORIS[ÉE]/i) || 
            trimmedLine.toLowerCase().includes('**autorisé') ||
            trimmedLine.toLowerCase().includes('**autorisation')) {
            return (
                <View key={index} style={styles.allowedSection}>
                    <Text style={styles.allowedIcon}>✅</Text>
                    <Text style={styles.allowedText}>
                        {trimmedLine.replace(/^[✅☑]\s*/g, '').replace(/\*\*/g, '').trim()}
                    </Text>
                </View>
            );
        }
        
        // Détecter les sections avec emoji ❌ ou variations
        if (trimmedLine.startsWith('❌') || trimmedLine.startsWith('✖') || trimmedLine.startsWith('✗') ||
            trimmedLine.match(/^[❌✖✗]|^\*\*INTERDIT/i) || 
            trimmedLine.toLowerCase().includes('**interdit')) {
            return (
                <View key={index} style={styles.forbiddenSection}>
                    <Text style={styles.forbiddenIcon}>❌</Text>
                    <Text style={styles.forbiddenText}>
                        {trimmedLine.replace(/^[❌✖✗]\s*/g, '').replace(/\*\*/g, '').trim()}
                    </Text>
                </View>
            );
        }
        
        // Détecter les listes numérotées (1. 2. 3.)
        const numberedMatch = trimmedLine.match(/^(\d+)\.\s(.+)$/);
        if (numberedMatch) {
            return (
                <View key={index} style={styles.listItem}>
                    <View style={styles.listNumber}>
                        <Text style={styles.listNumberText}>{numberedMatch[1]}</Text>
                    </View>
                    <Text style={styles.listItemText}>{renderInlineFormatting(numberedMatch[2])}</Text>
                </View>
            );
        }
        
        // Détecter les listes avec tirets (- item)
        if (trimmedLine.match(/^[-•]\s/)) {
            const content = trimmedLine.substring(1).trim();
            return (
                <View key={index} style={styles.bulletItem}>
                    <Text style={styles.bullet}>•</Text>
                    <Text style={styles.bulletText}>{renderInlineFormatting(content)}</Text>
                </View>
            );
        }
        
        // Détecter les citations (> texte)
        if (trimmedLine.startsWith('>')) {
            return (
                <View key={index} style={styles.quoteBlock}>
                    <Text style={styles.quoteText}>
                        {renderInlineFormatting(trimmedLine.substring(1).trim())}
                    </Text>
                </View>
            );
        }
        
        // Détecter les notes importantes (💡 ou variations)
        if (trimmedLine.match(/💡|⚠️|📌|ℹ️/i) || 
            trimmedLine.toLowerCase().includes('mots importants') ||
            trimmedLine.toLowerCase().includes('important :') ||
            trimmedLine.toLowerCase().includes('note :')) {
            const icon = trimmedLine.match(/[💡⚠️📌ℹ️]/)?.[0] || '💡';
            return (
                <View key={index} style={styles.importantNote}>
                    <Text style={styles.importantIcon}>{icon}</Text>
                    <Text style={styles.importantText}>
                        {renderInlineFormatting(trimmedLine.replace(/[💡⚠️📌ℹ️]/g, '').trim())}
                    </Text>
                </View>
            );
        }
        
        // Ligne vide = espace
        if (trimmedLine === '') {
            return <View key={index} style={{ height: 8 }} />;
        }
        
        // Texte normal avec gras inline (**texte**)
        return (
            <Text key={index} style={styles.paragraph}>
                {renderInlineFormatting(trimmedLine)}
            </Text>
        );
    };

    // Fonction pour formater le texte inline (gras, italique, etc.)
    const renderInlineFormatting = (text: string) => {
        const parts = text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g);
        return parts.map((part, i) => {
            // Gras
            if (part.startsWith('**') && part.endsWith('**')) {
                return (
                    <Text key={i} style={styles.bold}>
                        {part.replace(/\*\*/g, '')}
                    </Text>
                );
            }
            // Italique
            if (part.startsWith('*') && part.endsWith('*') && !part.startsWith('**')) {
                return (
                    <Text key={i} style={styles.italic}>
                        {part.replace(/\*/g, '')}
                    </Text>
                );
            }
            // Code inline
            if (part.startsWith('`') && part.endsWith('`')) {
                return (
                    <Text key={i} style={styles.inlineCode}>
                        {part.replace(/`/g, '')}
                    </Text>
                );
            }
            return part;
        });
    };

    const containerStyle = variant === 'scenario' ? styles.scenarioContainer :
                          variant === 'lesson' ? styles.lessonContainer :
                          variant === 'briefing' ? styles.briefingContainer :
                          variant === 'step' ? styles.stepContainer :
                          styles.instructionContainer;

    return (
        <View style={containerStyle}>
            {lines.map((line, index) => renderLine(line, index))}
        </View>
    );
};

const styles = StyleSheet.create({
    // Containers
    scenarioContainer: {
        backgroundColor: '#F9FAFB',
        padding: 24,
        borderRadius: 16,
        borderLeftWidth: 5,
        borderLeftColor: '#6366F1',
        gap: 16,
        ...(isWeb 
            ? { boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)' }
            : {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.04,
                shadowRadius: 8,
                elevation: 2,
            }
        ),
    },
    instructionContainer: {
        backgroundColor: '#FFFFFF',
        padding: 24,
        borderRadius: 16,
        borderWidth: 2,
        borderColor: 'rgba(99, 102, 241, 0.2)',
        gap: 14,
        ...(isWeb 
            ? { boxShadow: '0 2px 8px rgba(0, 0, 0, 0.04)' }
            : {
                shadowColor: '#000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.04,
                shadowRadius: 8,
                elevation: 2,
            }
        ),
    },
    lessonContainer: {
        backgroundColor: '#EEF2FF',
        padding: 28,
        borderRadius: 16,
        borderLeftWidth: 5,
        borderLeftColor: '#6366F1',
        gap: 12,
    },
    briefingContainer: {
        gap: 12,
    },
    stepContainer: {
        gap: 10,
    },

    // Titres
    boldTitle: {
        fontSize: 18,
        fontWeight: '800',
        color: '#111827',
        marginTop: 12,
        marginBottom: 8,
        letterSpacing: -0.3,
    },

    // Sections autorisées/interdites
    allowedSection: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        backgroundColor: '#ECFDF5',
        padding: 16,
        borderRadius: 12,
        gap: 12,
        marginVertical: 4,
        borderLeftWidth: 4,
        borderLeftColor: '#10B981',
    },
    allowedIcon: {
        fontSize: 20,
        marginTop: 2,
    },
    allowedText: {
        flex: 1,
        fontSize: 16,
        lineHeight: 26,
        color: '#065F46',
        fontWeight: '600',
    },
    forbiddenSection: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        backgroundColor: '#FEF2F2',
        padding: 16,
        borderRadius: 12,
        gap: 12,
        marginVertical: 4,
        borderLeftWidth: 4,
        borderLeftColor: '#EF4444',
    },
    forbiddenIcon: {
        fontSize: 20,
        marginTop: 2,
    },
    forbiddenText: {
        flex: 1,
        fontSize: 16,
        lineHeight: 26,
        color: '#991B1B',
        fontWeight: '600',
    },

    // Listes numérotées
    listItem: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 14,
        marginVertical: 6,
        paddingLeft: 8,
    },
    listNumber: {
        width: 32,
        height: 32,
        borderRadius: 16,
        backgroundColor: '#6366F1',
        alignItems: 'center',
        justifyContent: 'center',
        marginTop: 2,
        ...(isWeb 
            ? { boxShadow: '0 2px 6px rgba(99, 102, 241, 0.3)' }
            : {
                shadowColor: '#6366F1',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.3,
                shadowRadius: 6,
                elevation: 3,
            }
        ),
    },
    listNumberText: {
        fontSize: 15,
        fontWeight: '800',
        color: '#FFFFFF',
    },
    listItemText: {
        flex: 1,
        fontSize: 16,
        lineHeight: 26,
        color: '#374151',
        fontWeight: '500',
        marginTop: 4,
    },

    // Listes à puces
    bulletItem: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        gap: 12,
        marginVertical: 4,
        paddingLeft: 12,
    },
    bullet: {
        fontSize: 20,
        color: '#6366F1',
        fontWeight: '900',
        marginTop: 2,
    },
    bulletText: {
        flex: 1,
        fontSize: 16,
        lineHeight: 26,
        color: '#4B5563',
        fontWeight: '500',
    },

    // Notes importantes
    importantNote: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        backgroundColor: '#FEF3C7',
        padding: 16,
        borderRadius: 12,
        gap: 12,
        marginVertical: 8,
        borderLeftWidth: 4,
        borderLeftColor: '#F59E0B',
        ...(isWeb 
            ? { boxShadow: '0 2px 6px rgba(245, 158, 11, 0.15)' }
            : {
                shadowColor: '#F59E0B',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.15,
                shadowRadius: 6,
                elevation: 2,
            }
        ),
    },
    importantIcon: {
        fontSize: 20,
        marginTop: 2,
    },
    importantText: {
        flex: 1,
        fontSize: 15,
        lineHeight: 25,
        color: '#92400E',
        fontWeight: '600',
    },

    // Texte normal
    paragraph: {
        fontSize: 17,
        lineHeight: 28,
        color: '#1F2937',
        marginVertical: 4,
        fontWeight: '400',
    },
    bold: {
        fontWeight: '700',
        color: '#111827',
    },
    italic: {
        fontStyle: 'italic',
        color: '#4B5563',
    },
    inlineCode: {
        fontFamily: isWeb ? 'monospace' : 'Courier',
        backgroundColor: '#F3F4F6',
        paddingHorizontal: 6,
        paddingVertical: 2,
        borderRadius: 4,
        fontSize: 15,
        color: '#EF4444',
    },

    // Citations
    quoteBlock: {
        backgroundColor: '#F9FAFB',
        borderLeftWidth: 4,
        borderLeftColor: '#9CA3AF',
        padding: 16,
        borderRadius: 8,
        marginVertical: 8,
    },
    quoteText: {
        fontSize: 16,
        lineHeight: 26,
        color: '#6B7280',
        fontStyle: 'italic',
    },
});
export default RichTextRenderer;


