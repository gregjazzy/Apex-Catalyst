#!/usr/bin/env python3
import re

print("🔄 Reconstruction du fichier SQL avec FR et EN synchronisés...")

# Lire le fichier FR actuel (déjà nettoyé)
with open('IMPORT_280_DEFIS_SANS_COMMENTAIRES.sql', 'r', encoding='utf-8') as f:
    content_fr = f.read()

# Lire le fichier EN original
with open('DAILY_CHALLENGES_140_EN_TO_PASTE.sql', 'r', encoding='utf-8') as f:
    content_en = f.read()

# Extraire les défis FR (déjà nettoyés)
defis_fr = re.findall(r"INSERT INTO daily_challenge_templates.*?VALUES \('.*?-FR'.*?language = EXCLUDED\.language;", content_fr, re.DOTALL)

# Extraire les défis EN
defis_en = re.findall(r"INSERT INTO daily_challenge_templates.*?VALUES \('.*?-EN'.*?language = EXCLUDED\.language;", content_en, re.DOTALL)

print(f"✅ Défis FR trouvés: {len(defis_fr)}")
print(f"✅ Défis EN trouvés: {len(defis_en)}")

# Nettoyer les variables dans les défis EN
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

defis_en_clean = []
for defi in defis_en:
    for var_pattern, replacement in replacements_en.items():
        defi = re.sub(var_pattern, replacement, defi)
    # Nettoyer la colonne variables
    defi = re.sub(r"',\s*'\{[^}]+\}'(?=,\s*'en'\))", "', NULL", defi)
    defis_en_clean.append(defi)

# Créer le nouveau fichier
output = []
output.append("DELETE FROM daily_challenges WHERE template_id LIKE '%-FR' OR template_id LIKE '%-EN';")
output.append("DELETE FROM daily_challenge_templates WHERE id LIKE '%-FR' OR id LIKE '%-EN';")

# Ajouter tous les défis FR
for defi in defis_fr:
    output.append(defi)

# Ajouter tous les défis EN nettoyés
for defi in defis_en_clean:
    output.append(defi)

# Écrire le résultat
with open('IMPORT_280_DEFIS_FR_EN_SYNCHRO.sql', 'w', encoding='utf-8') as f:
    f.write('\n'.join(output))

print(f"\n✅ Fichier créé : IMPORT_280_DEFIS_FR_EN_SYNCHRO.sql")
print(f"📊 Total : {len(defis_fr) + len(defis_en_clean)} défis (140 FR + 140 EN)")
print(f"🧹 Variables nettoyées dans les deux langues")

