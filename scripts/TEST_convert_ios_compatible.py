#!/usr/bin/env python3
"""
TEST: Convertir UN fichier audio en format compatible iOS et tester
"""
import subprocess
from pathlib import Path

# Prendre un fichier WAV existant
source_wav = Path("/Users/gregorymittelette/Documents/coqui/daily_challenges_140_COMPLETE_REVISED_FINAL_jenny/daily_challenge_comm_01_en.wav")

if not source_wav.exists():
    print(f"❌ Fichier source introuvable: {source_wav}")
    exit(1)

output_dir = Path("output")
output_dir.mkdir(exist_ok=True)

# Test 1: MP3 avec paramètres iOS-friendly
output_mp3 = output_dir / "test_ios_compatible.mp3"

print("🔄 Conversion WAV → MP3 compatible iOS...")
print(f"   Source: {source_wav.name}")

ffmpeg_cmd = [
    "ffmpeg", "-y", 
    "-i", str(source_wav),
    "-codec:a", "libmp3lame",  # Encoder MP3 standard
    "-ar", "44100",             # Sample rate 44.1kHz
    "-ac", "2",                 # Stereo
    "-b:a", "128k",             # Bitrate 128k (standard)
    "-write_xing", "0",         # Désactiver Xing header (peut causer des problèmes iOS)
    str(output_mp3)
]

result = subprocess.run(ffmpeg_cmd, capture_output=True, text=True)

if result.returncode == 0:
    print(f"✅ Fichier créé: {output_mp3}")
    print(f"   Taille: {output_mp3.stat().st_size / 1024:.2f} KB")
    print(f"\n🎧 Teste ce fichier dans l'app pour voir s'il fonctionne!")
    print(f"\n📋 Commande pour uploader sur Supabase:")
    print(f"   Upload manuellement ce fichier sur:")
    print(f"   Apex-audio/daily_challenges/en/daily_challenge_comm_01_en.mp3")
else:
    print(f"❌ Erreur FFmpeg:")
    print(result.stderr)



