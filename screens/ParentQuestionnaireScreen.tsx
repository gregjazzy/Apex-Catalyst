// /screens/ParentQuestionnaireScreen.tsx

import React, { useState } from 'react';
import { View, StyleSheet } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import ParentQuestionnaireModal from '../components/ParentQuestionnaireModal';

type Props = NativeStackScreenProps<any, 'ParentQuestionnaire'>;

const ParentQuestionnaireScreen: React.FC<Props> = ({ navigation, route }) => {
  const { explorerId, explorerName } = route.params;

  const handleComplete = () => {
    // Retour aux réglages avancés après complétion
    navigation.goBack();
  };

  const handleSkip = () => {
    // Retour aux réglages avancés si l'utilisateur saute
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <ParentQuestionnaireModal
        visible={true}
        explorerId={explorerId}
        explorerName={explorerName}
        onComplete={handleComplete}
        onSkip={handleSkip}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});

export default ParentQuestionnaireScreen;

