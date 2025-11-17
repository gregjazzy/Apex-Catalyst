#!/usr/bin/env python3
import re

# Lire le fichier
with open('IMPORT_280_DEFIS_SANS_COMMENTAIRES.sql', 'r', encoding='utf-8') as f:
    content = f.read()

# Remplacements des variables UNIQUEMENT dans le texte (pas dans les colonnes SQL)
# On fait les remplacements pour chaque langue
replacements_fr = {
    r'\{best_friend\}': 'ton ami',
    r'\{favorite_activity\}': 'ton activité préférée',
    r'\{favorite_game\}': 'ton jeu préféré',
    r'\{addiction_type\}': 'les écrans',
    r'\{addiction_detail\}': 'ce jeu',
    r'\{main_strength\}': 'ta force principale',
    r'\{main_challenge_1\}': 'ce défi',
    r'\{main_challenge_2\}': 'cet autre défi',
    r'\{parent_goal_1\}': 'cet objectif',
    r'\{parent_goal_2\}': 'cet autre objectif',
    r'\{sibling_name\}': 'ton frère/ta sœur',
    r'\{sibling_age\}': '8',
    r'\{parent_notes\}': ''
}

replacements_en = {
    r'\{best_friend\}': 'your friend',
    r'\{favorite_activity\}': 'your favorite activity',
    r'\{favorite_game\}': 'your favorite game',
    r'\{addiction_type\}': 'screens',
    r'\{addiction_detail\}': 'this game',
    r'\{main_strength\}': 'your main strength',
    r'\{main_challenge_1\}': 'this challenge',
    r'\{main_challenge_2\}': 'this other challenge',
    r'\{parent_goal_1\}': 'this goal',
    r'\{parent_goal_2\}': 'this other goal',
    r'\{sibling_name\}': 'your sibling',
    r'\{sibling_age\}': '8',
    r'\{parent_notes\}': ''
}

# Appliquer les remplacements FR et EN
for var_pattern, replacement in replacements_fr.items():
    content = re.sub(var_pattern, replacement, content)

for var_pattern, replacement in replacements_en.items():
    content = re.sub(var_pattern, replacement, content)

# Nettoyer aussi les références aux variables dans la colonne 'variables'
# Remplacer les listes de variables par NULL
content = re.sub(r"',\s*'\{[^}]+\}'(?=,\s*'(?:fr|en)'\))", "', NULL", content)

# Écrire le résultat
with open('IMPORT_280_DEFIS_NETTOYES_V2.sql', 'w', encoding='utf-8') as f:
    f.write(content)

print("✅ Fichier nettoyé créé : IMPORT_280_DEFIS_NETTOYES_V2.sql")
print("📊 Toutes les variables ont été remplacées")

