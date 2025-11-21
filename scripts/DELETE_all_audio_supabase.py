#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Script : Supprimer TOUS les fichiers audio de Supabase Storage
"""

from supabase import create_client, Client

# Configuration Supabase
SUPABASE_URL = "https://kwskztzhztgbnlvdqvaz.supabase.co"
SUPABASE_SERVICE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imt3c2t6dHpoenRnYm5sdmRxdmF6Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTcyNzU1NTIzNiwiZXhwIjoyMDQzMTMxMjM2fQ.aFNKzX4H2n49JImrJj1TfcUjKy7_TMi6E61M5aYfhY0"
BUCKET_NAME = "Apex-audio"

def delete_all_audio_from_supabase():
    print("============================================================")
    print("🗑️  SUPPRESSION DE TOUS LES FICHIERS AUDIO DE SUPABASE")
    print("============================================================\n")
    
    # Connexion à Supabase
    supabase: Client = create_client(SUPABASE_URL, SUPABASE_SERVICE_KEY)
    
    try:
        # Lister tous les fichiers
        print("📋 Listing des fichiers...")
        files = supabase.storage.from_(BUCKET_NAME).list()
        
        if not files:
            print("✅ Aucun fichier à supprimer !")
            return
        
        print(f"🔍 Trouvé {len(files)} fichiers\n")
        
        # Supprimer tous les fichiers
        file_paths = [f['name'] for f in files]
        
        print(f"🗑️  Suppression de {len(file_paths)} fichiers...")
        
        result = supabase.storage.from_(BUCKET_NAME).remove(file_paths)
        
        print(f"\n✅ {len(file_paths)} fichiers supprimés de Supabase !")
        
    except Exception as e:
        print(f"❌ Erreur : {e}")
    
    print("\n============================================================")
    print("✅ NETTOYAGE TERMINÉ !")
    print("============================================================")

if __name__ == '__main__':
    delete_all_audio_from_supabase()



