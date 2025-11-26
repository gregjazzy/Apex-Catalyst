#!/usr/bin/env python3
"""
Exécute la migration SQL pour les défis prioritaires
"""
from supabase import create_client

SUPABASE_URL = "https://wbnhtuktxccnxqqonryg.supabase.co"
SUPABASE_SERVICE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indibmh0dWt0eGNjbnhxcW9ucnlnIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc2MjgyMDQ0MiwiZXhwIjoyMDc4Mzk2NDQyfQ.F8QhnMSmdZL4DM8E7pZq7fR6WNkHk5MxVtAMkS8qLL0"

supabase = create_client(SUPABASE_URL, SUPABASE_SERVICE_KEY)

print("🔧 EXÉCUTION DE LA MIGRATION SQL")
print("=" * 60)

# Lire le fichier SQL
with open('../migrations/add_priority_to_daily_challenges.sql', 'r') as f:
    sql = f.read()

# Exécuter via l'API Supabase
# Note: Supabase Python ne supporte pas l'exécution de SQL brut
# Il faut utiliser le Dashboard ou psql
print("❌ Cette migration doit être exécutée via Supabase Dashboard")
print("\n📋 INSTRUCTIONS:")
print("1. Allez sur https://supabase.com")
print("2. Ouvrez SQL Editor")
print("3. Copiez le contenu de:")
print("   migrations/add_priority_to_daily_challenges.sql")
print("4. Exécutez le SQL")
print("\n✅ C'est tout !")

