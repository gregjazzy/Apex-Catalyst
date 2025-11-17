#!/usr/bin/env python3
import re

# Lire le fichier
with open('IMPORT_280_DEFIS_SANS_COMMENTAIRES.sql', 'r', encoding='utf-8') as f:
    content = f.read()

# Remplacements des variables dans le texte
replacements = {
    '{best_friend}': 'ton ami',
    '{favorite_activity}': 'ton activité préférée',
    '{favorite_game}': 'ton jeu préféré',
    '{addiction_type}': 'les écrans',
    '{addiction_detail}': 'ce jeu',
    '{main_strength}': 'ta force principale',
    '{main_challenge_1}': 'ce défi',
    '{main_challenge_2}': 'cet autre défi',
    '{parent_goal_1}': 'cet objectif',
    '{parent_goal_2}': 'cet autre objectif',
    '{sibling_name}': 'ton frère/ta sœur',
    '{sibling_age}': '8',
    '{parent_notes}': ''
}

# Remplacer les variables dans le contenu
for var, replacement in replacements.items():
    content = content.replace(var, replacement)

# Nettoyer aussi la colonne variables (mettre NULL au lieu de listes de variables)
# Pattern pour trouver les colonnes variables avec des valeurs
content = re.sub(r"',\s*'\{\".*?\"\}'(?=,\s*'(?:fr|en)'\))", "', NULL", content)

# Écrire le résultat
with open('IMPORT_280_DEFIS_NETTOYES.sql', 'w', encoding='utf-8') as f:
    f.write(content)

print("✅ Fichier nettoyé créé : IMPORT_280_DEFIS_NETTOYES.sql")
print("📊 Toutes les variables ont été remplacées par du texte générique")

