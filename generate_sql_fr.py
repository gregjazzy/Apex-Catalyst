#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Génère le fichier SQL d'insertion des 140 défis quotidiens français
à partir du fichier TOUS_LES_DEFIS_140_COMPLET.txt
"""

import re

def escape_sql(text):
    """Échappe les apostrophes pour PostgreSQL"""
    if text is None:
        return ''
    return text.replace("'", "''")

def parse_defis(filename):
    """Parse le fichier texte et extrait tous les défis"""
    with open(filename, 'r', encoding='utf-8') as f:
        content = f.read()
    
    defis = []
    
    # Mapping des thèmes
    theme_map = {
        'COMMUNICATION': 'communication',
        'CONFIANCE': 'confiance',
        'ÉMOTIONS': 'gestion_emotions',
        'ORGANISATION': 'organisation',
        'RELATIONS SOCIALES': 'relations_sociales',
        'RÉSOLUTION': 'resolution_problemes',
        'CONCENTRATION': 'concentration',
        'ÉCRANS': 'gestion_ecrans',
        'IA': 'ia_numerique',
        'FAMILIALES': 'relations_familiales'
    }
    
    # Extraire les blocs de défis
    pattern = r'\[([A-Z]+-\d+)\]\s+([^\n]+)\n─+\n\n📋 INSTRUCTION[^\n]*:\n(.*?)\n\n❓ QUESTIONS DE RÉFLEXION'
    matches = re.finditer(pattern, content, re.DOTALL)
    
    for match in matches:
        defi_id = match.group(1)
        titre = match.group(2).strip()
        instruction = match.group(3).strip()
        
        # Extraire le thème du ID
        theme_code = defi_id.split('-')[0]
        theme = 'communication'  # default
        for key, val in theme_map.items():
            if key[:4] in theme_code:
                theme = val
                break
        
        # Extraire les métadonnées (simplifié pour l'instant)
        target_challenges = '{shyness,social}'
        target_goals = '{relationships,confidence}'
        xp = 30
        
        # Extraire leçon stratégique (pattern simplifié)
        lecon_pattern = r'💡 LEÇON STRATÉGIQUE.*?:\n(.*?)\n\n🚀'
        lecon_match = re.search(lecon_pattern, content[match.end():match.end()+2000], re.DOTALL)
        lecon_strategique = lecon_match.group(1).strip() if lecon_match else "À compléter"
        
        # Extraire conseil continuité
        conseil_pattern = r'🚀 CONSEIL CONTINUITÉ.*?:\n(.*?)\n\n✨'
        conseil_match = re.search(conseil_pattern, content[match.end():match.end()+2000], re.DOTALL)
        conseil_continuite = conseil_match.group(1).strip() if conseil_match else "À compléter"
        
        # Extraire impacts
        impact_pattern = r'✨ IMPACT LONG TERME.*?:\n(.*?)\n\n📊'
        impact_match = re.search(impact_pattern, content[match.end():match.end()+2000], re.DOTALL)
        impact_text = impact_match.group(1).strip() if impact_match else ""
        impacts = re.findall(r'• [✨💙🏆🎯🗣️🚀⚡👥📚🎮🧠💪🌟]+ (.+)', impact_text)
        
        # Détecter les variables
        variables = []
        if '{best_friend}' in instruction:
            variables.append('best_friend')
        if '{favorite_activity}' in instruction:
            variables.append('favorite_activity')
        if '{favorite_game}' in instruction:
            variables.append('favorite_game')
        if '{addiction_type}' in instruction or '{addiction_detail}' in instruction:
            variables.extend(['addiction_type', 'addiction_detail'])
        if '{sibling_name}' in instruction:
            variables.append('sibling_name')
        
        defis.append({
            'id': f"{defi_id}-FR",
            'titre': titre,
            'instruction': instruction,
            'theme': theme,
            'target_challenges': target_challenges,
            'target_goals': target_goals,
            'xp': xp,
            'lecon_strategique': lecon_strategique,
            'conseil_continuite': conseil_continuite,
            'impact_long_terme': impacts,
            'variables': variables
        })
    
    return defis

def generate_sql(defis, output_file):
    """Génère le fichier SQL d'insertion"""
    with open(output_file, 'w', encoding='utf-8') as f:
        f.write("-- " + "="*76 + "\n")
        f.write("-- INSERTION DES 140 DÉFIS QUOTIDIENS EN FRANÇAIS\n")
        f.write("-- " + "="*76 + "\n\n")
        f.write("DELETE FROM daily_challenge_templates WHERE language = 'fr';\n\n")
        
        for i, defi in enumerate(defis):
            # Échapper tous les textes
            titre = escape_sql(defi['titre'])
            instruction = escape_sql(defi['instruction'])
            lecon = escape_sql(defi['lecon_strategique'])
            conseil = escape_sql(defi['conseil_continuite'])
            
            # Formatter les impacts en array PostgreSQL
            impacts_escaped = [escape_sql(imp) for imp in defi['impact_long_terme']]
            impacts_array = '{"' + '","'.join(impacts_escaped) + '"}'
            
            # Formatter les variables
            if defi['variables']:
                variables_array = '{"' + '","'.join(defi['variables']) + '"}'
            else:
                variables_array = 'NULL'
            
            sql = f"""INSERT INTO daily_challenge_templates (id, titre, instruction, theme, target_challenges, target_goals, xp, lecon_strategique, conseil_continuite, impact_long_terme, variables, language)
VALUES ('{defi['id']}', '{titre}', '{instruction}', '{defi['theme']}', '{defi['target_challenges']}', '{defi['target_goals']}', {defi['xp']}, '{lecon}', '{conseil}', '{impacts_array}', {variables_array}, 'fr');\n\n"""
            
            f.write(sql)
        
        f.write("-- " + "="*76 + "\n")
        f.write(f"-- Total: {len(defis)} défis insérés\n")
        f.write("-- " + "="*76 + "\n")

if __name__ == '__main__':
    print("🔄 Parsing des défis...")
    defis = parse_defis('/Users/gregorymittelette/Documents/Apex-Desktop/TOUS_LES_DEFIS_140_COMPLET.txt')
    print(f"✅ {len(defis)} défis trouvés")
    
    print("🔄 Génération du SQL...")
    generate_sql(defis, '/Users/gregorymittelette/Documents/Apex-Desktop/DAILY_CHALLENGES_140_FR_PROPRE.sql')
    print("✅ Fichier DAILY_CHALLENGES_140_FR_PROPRE.sql créé!")




