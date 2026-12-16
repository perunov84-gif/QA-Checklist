import React, { useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import { ChecklistContext } from '../context/ChecklistContext';
import questionsTree from '../data/questions-tree.json';

export default function QuestionFlowScreen({ navigation }) {
  const { currentNodeId, setCurrentNodeId, setActiveChecklistId } =
    useContext(ChecklistContext);

  const node = questionsTree.nodes[currentNodeId || questionsTree.rootId];

  function handleOptionPress(nextId) {
    const nextNode = questionsTree.nodes[nextId];

    if (nextNode.type === 'result') {
      setActiveChecklistId(nextNode.checklistId);
      setCurrentNodeId(questionsTree.rootId);
      navigation.navigate('ChecklistResult');
    } else {
      setCurrentNodeId(nextId);
    }
  }

  function handleBack() {
    setCurrentNodeId(questionsTree.rootId);
    navigation.goBack();
  }

  if (!node) {
    return (
      <View style={styles.container}>
        <Text style={styles.errorText}>Ошибка: узел дерева не найден</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.card}>
          <Text style={styles.question}>{node.text}</Text>
        </View>

        <View style={styles.options}>
          {node.options.map(option => (
            <TouchableOpacity
              key={option.nextId}
              style={styles.optionButton}
              onPress={() => handleOptionPress(option.nextId)}
              activeOpacity={0.75}
            >
              <Text style={styles.optionText}>{option.label}</Text>
              <Text style={styles.arrow}>→</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {currentNodeId && currentNodeId !== questionsTree.rootId && (
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <Text style={styles.backText}>← Начать сначала</Text>
        </TouchableOpacity>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  scroll: {
    padding: 20,
    paddingBottom: 80,
  },
  card: {
    backgroundColor: '#4F46E5',
    borderRadius: 16,
    padding: 24,
    marginBottom: 24,
  },
  question: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFFFFF',
    lineHeight: 30,
  },
  options: {
    gap: 12,
  },
  optionButton: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  optionText: {
    fontSize: 16,
    color: '#1A1A2E',
    fontWeight: '500',
    flex: 1,
  },
  arrow: {
    fontSize: 18,
    color: '#4F46E5',
    marginLeft: 8,
  },
  backButton: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  backText: {
    fontSize: 15,
    color: '#6B7280',
    textAlign: 'center',
  },
  errorText: {
    padding: 20,
    color: '#EF4444',
    fontSize: 16,
  },
});
