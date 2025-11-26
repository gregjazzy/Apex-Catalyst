// Script pour vérifier les fichiers audio dans Supabase
const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = 'https://wbnhtuktxccnxqqonryg.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Indibmh0dWt0eGNjbnhxcW9ucnlnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Mjk1MTY5ODcsImV4cCI6MjA0NTA5Mjk4N30.PW-C4yv75rLEFqkj4uTNGjdIQD_Fz7OL9gKNH0Mg-3E';

const supabase = createClient(supabaseUrl, supabaseKey);

async function listAudioFiles() {
  console.log('🔍 Vérification des fichiers audio dans Supabase...\n');
  
  // Lister les fichiers dans daily_challenges/fr/
  const { data, error } = await supabase
    .storage
    .from('Apex-audio')
    .list('daily_challenges/fr', {
      limit: 200,
      offset: 0,
    });

  if (error) {
    console.error('❌ Erreur:', error);
    return;
  }

  console.log(`✅ Trouvé ${data.length} fichiers dans daily_challenges/fr/\n`);
  
  if (data.length === 0) {
    console.log('⚠️ Aucun fichier trouvé !');
    console.log('\nVérifiez que :');
    console.log('1. Le bucket "Apex-audio" existe');
    console.log('2. Le dossier "daily_challenges/fr/" existe');
    console.log('3. Les fichiers ont bien été uploadés');
  } else {
    console.log('📁 Premiers 20 fichiers :');
    data.slice(0, 20).forEach((file, i) => {
      console.log(`  ${i + 1}. ${file.name}`);
    });
    
    // Vérifier si DIV-12-FR existe
    const div12 = data.find(f => f.name.includes('div_12') || f.name.includes('DIV-12'));
    if (div12) {
      console.log(`\n✅ DIV-12 trouvé : ${div12.name}`);
    } else {
      console.log('\n❌ DIV-12 NON trouvé');
    }
    
    // Vérifier si EMO-03-FR existe
    const emo03 = data.find(f => f.name.includes('emo_03') || f.name.includes('EMO-03'));
    if (emo03) {
      console.log(`✅ EMO-03 trouvé : ${emo03.name}`);
    } else {
      console.log('❌ EMO-03 NON trouvé');
    }
  }
}

listAudioFiles().catch(console.error);

