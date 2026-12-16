import React, { useContext, useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Share,
  Alert,
} from 'react-native';
import { ChecklistContext } from '../context/ChecklistContext';

export default function ChecklistResultScreen({ navigation }) {
  const { activeChecklistId, saveChecklist } =
    useContext(ChecklistContext);

  const [template, setTemplate] = useState(null);
  const [checkedItems, setCheckedItems] = useState(new Set());

  useEffect(() => {
    if (!activeChecklistId) {
      return;
    }

    // Metro требует статический путь к каждому включённому шаблону.
    const tpl = require('../data/checklist-templates/web_spa_basic.json');
    if (tpl.id !== activeChecklistId) {
      setTemplate(null);
      Alert.alert('Ошибка', `Шаблон "${activeChecklistId}" не найден`);
      return;
    }
    setTemplate(tpl);
    setCheckedItems(new Set());
  }, [activeChecklistId]);

  function toggleItem(itemId) {
    setCheckedItems(prev => {
      const next = new Set(prev);
      next.has(itemId) ? next.delete(itemId) : next.add(itemId);
      return next;
    });
  }

  async function handleSave() {
    if (!template) return;
    await saveChecklist(template, Array.from(checkedItems));
    Alert.alert('Сохранено', 'Чек-лист добавлен в сохранённые');
  }

  async function handleShare() {
    if (!template) return;

    const lines = [`📋 ${template.title}`, ''];
    template.sections.forEach(section => {
      lines.push(`## ${section.title}`);
      section.items.forEach(item => {
        const mark = checkedItems.has(item.id) ? '✅' : '⬜';
        lines.push(`${mark} ${item.text}`);
      });
      lines.push('');
    });

    await Share.share({ message: lines.join('\n') });
  }

  if (!template) {
    return (
      <View style={styles.center}>
        <Text style={styles.loadingText}>Загрузка чек-листа…</Text>
      </View>
    );
  }

  const allItems = template.sections.flatMap(s => s.items);
  const doneCount = allItems.filter(i => checkedItems.has(i.id)).length;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>{template.title}</Text>
        <Text style={styles.progress}>
          {doneCount} / {allItems.length} выполнено
        </Text>
      </View>

      <FlatList
        data={template.sections}
        keyExtractor={section => section.title}
        contentContainerStyle={styles.list}
        renderItem={({ item: section }) => (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            {section.items.map(item => (
              <TouchableOpacity
                key={item.id}
                style={styles.item}
                onPress={() => toggleItem(item.id)}
                activeOpacity={0.7}
              >
                <Text style={styles.checkbox}>
                  {checkedItems.has(item.id) ? '✅' : '⬜'}
                </Text>
                <Text
                  style={[
                    styles.itemText,
                    checkedItems.has(item.id) && styles.itemDone,
                  ]}
                >
                  {item.text}
                </Text>
                {item.priority === 'high' && (
                  <Text style={styles.priorityBadge}>!</Text>
                )}
              </TouchableOpacity>
            ))}
          </View>
        )}
      />

      <View style={styles.actions}>
        <TouchableOpacity style={styles.actionBtn} onPress={handleSave}>
          <Text style={styles.actionBtnText}>💾 Сохранить</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.actionBtn, styles.actionBtnSecondary]}
          onPress={handleShare}
        >
          <Text style={[styles.actionBtnText, styles.actionBtnTextSecondary]}>
            ↗ Поделиться
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    fontSize: 16,
    color: '#6B7280',
  },
  header: {
    backgroundColor: '#4F46E5',
    padding: 20,
    paddingBottom: 24,
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  progress: {
    fontSize: 14,
    color: '#C7D2FE',
  },
  list: {
    padding: 16,
    paddingBottom: 100,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '700',
    color: '#6B7280',
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    marginBottom: 8,
    marginLeft: 4,
  },
  item: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 10,
    marginBottom: 6,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.04,
    shadowRadius: 3,
    elevation: 1,
  },
  checkbox: {
    fontSize: 18,
    marginRight: 10,
    marginTop: 1,
  },
  itemText: {
    fontSize: 15,
    color: '#374151',
    flex: 1,
    lineHeight: 21,
  },
  itemDone: {
    color: '#9CA3AF',
    textDecorationLine: 'line-through',
  },
  priorityBadge: {
    fontSize: 16,
    color: '#EF4444',
    fontWeight: '700',
    marginLeft: 6,
  },
  actions: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: 'row',
    gap: 12,
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#E5E7EB',
  },
  actionBtn: {
    flex: 1,
    backgroundColor: '#4F46E5',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  actionBtnSecondary: {
    backgroundColor: '#EEF2FF',
  },
  actionBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '600',
  },
  actionBtnTextSecondary: {
    color: '#4F46E5',
  },
});
