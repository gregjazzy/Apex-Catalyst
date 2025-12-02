# 🚀 HANDOVER APEX - Session 30 Nov 2025

## 📋 RÉSUMÉ DE LA SESSION

### ✅ Ce qui a été fait

#### 1. Système `launch_week` pour les nouveaux utilisateurs
- **Fichier modifié** : `services/dailyChallengeService.ts`
- **Logique** : Les nouveaux arrivants reçoivent les défis prioritaires dans l'ordre :
  1. D'abord les défis avec `launch_week` correspondant à leur semaine d'ancienneté
  2. Rattrapage des défis prioritaires manqués (semaines antérieures)
  3. Fallback sur random si plus de défis prioritaires
- **Bonus** : Évite les doublons (ne propose jamais un défi déjà fait)

#### 2. Génération TTS - Défis Explorer FR restants
- **122 audios générés** avec ElevenLabs
- **Contenu inclus** : Instructions + Objectif + Conseils + Impact à long terme
- **Uploadés** vers Supabase Storage (`Apex-audio/daily_challenges/fr/`)
- **Fichiers locaux** : `/scripts/output/audio_restants_fr/`

---

## ⏳ CE QUI RESTE À FAIRE

### 1. Audios Anglais (Défis Explorer EN restants)
**Commande à lancer :**
```bash
cd /Users/gregorymittelette/Documents/Apex-Desktop/scripts && ./RUN_ALL_EN.sh
```

Ce script fait tout automatiquement :
- Extraction des textes
- Génération TTS (~15-20 min)
- Upload vers Supabase

**Si upload échoue (DNS)** : Drag & drop manuel dans Supabase Dashboard :
- Storage → Apex-audio → daily_challenges → en
- Fichiers dans : `/scripts/output/audio_restants_en/`

### 2. Commit des changements
```bash
cd /Users/gregorymittelette/Documents/Apex-Desktop
git add .
git commit -m "feat: système launch_week pour défis prioritaires nouveaux utilisateurs"
```

### 3. Test du système launch_week
- Créer un nouveau compte
- Vérifier que le défi proposé a `launch_week = 1`
- Attendre la semaine 2 et vérifier `launch_week = 2`

---

## 📁 FICHIERS CLÉS

### Scripts TTS (dans `/scripts/`)
| Fichier | Description |
|---------|-------------|
| `EXTRACT_TTS_RESTANTS_EN.py` | Extraction textes anglais |
| `GENERATE_TTS_RESTANTS_EN.py` | Génération audios ElevenLabs |
| `UPLOAD_RESTANTS_EN.py` | Upload Supabase |
| `RUN_ALL_EN.sh` | Script tout-en-un |

### Outputs (dans `/scripts/output/`)
| Dossier/Fichier | Description |
|-----------------|-------------|
| `audio_restants_fr/` | 122 MP3 français (uploadés ✅) |
| `audio_restants_en/` | MP3 anglais (à générer) |
| `TTS_RESTANTS_FR.json` | Textes français extraits |
| `TTS_RESTANTS_EN.json` | Textes anglais extraits |

### Code modifié
| Fichier | Modification |
|---------|--------------|
| `services/dailyChallengeService.ts` | Système launch_week + anti-doublon |

---

## 🔑 CREDENTIALS

### ElevenLabs TTS
- **API Key** : `745e3dba303a7884ee76904e66936b854381054e556df546eaf31813d17e3693`
- **Voice ID** : `FvmvwvObRqIHojkEGh5N`

### Supabase
- **URL** : `https://uzjtspywbfnhpjkuhdml.supabase.co`
- **Service Role Key** : Dans les scripts Python

---

## 📊 ÉTAT DES AUDIOS

### Défis Hebdo
| Niveau | Langue | Prioritaires | Restants | Total |
|--------|--------|--------------|----------|-------|
| Explorer | FR | ✅ 20 | ✅ 122 | 142 |
| Explorer | EN | ✅ 20 | ⏳ ~122 | ~142 |
| Challenger | FR | ✅ 40 | - | 40 |
| Challenger | EN | ⏳ | - | 40 |
| Leader | FR | ✅ 40 | - | 40 |
| Leader | EN | ⏳ | - | 40 |

### Modules
| Niveau | Langue | Statut |
|--------|--------|--------|
| Challenger | FR | ✅ Uploadés |
| Leader | FR | ✅ Uploadés |
| Challenger/Leader | EN | ⏳ À faire |

---

## 🎯 ORDRE DE PRIORITÉ DES DÉFIS (rappel)

1. **Niveau 1** : Défi personnalisé parent (priorité absolue)
2. **Niveau 2** : Défi Live Show (si explorateur participe)
3. **Niveau 3** : Défi hebdomadaire avec système `launch_week`

---

## 🐛 PROBLÈME CONNU

**DNS Supabase** : L'environnement sandbox Cursor ne peut pas résoudre le DNS Supabase. 
**Solution** : Lancer les scripts depuis le terminal macOS natif ou upload manuel via dashboard.

---

## 📞 CONTACT

Questions ? Reprendre la conversation avec le contexte de ce handover.

---

*Généré le 30 Nov 2025 à ~03:00*



