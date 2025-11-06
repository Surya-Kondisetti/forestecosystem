import * as WebBrowser from 'expo-web-browser';
import { FileText, Download, BookOpen } from 'lucide-react-native';
import { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Platform,
  Alert,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { mockPDFResources } from '@/mocks/data';
import { Colors } from '@/constants/colors';

const CATEGORY_COLORS = {
  Safety: Colors.primary,
  Training: Colors.accent,
  Legal: Colors.warning,
  Emergency: Colors.danger,
  Medical: Colors.secondary,
};

interface PDFCardProps {
  title: string;
  description: string;
  category: string;
  size: string;
  onPress: () => void;
}

function PDFCard({ title, description, category, size, onPress }: PDFCardProps) {
  const categoryColor = CATEGORY_COLORS[category as keyof typeof CATEGORY_COLORS] || Colors.gray[600];

  return (
    <TouchableOpacity 
      style={styles.card} 
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={[styles.iconContainer, { backgroundColor: categoryColor + '15' }]}>
        <FileText size={28} color={categoryColor} />
      </View>
      <View style={styles.cardContent}>
        <View style={styles.cardHeader}>
          <Text style={styles.cardTitle}>{title}</Text>
          <View style={[styles.categoryBadge, { backgroundColor: categoryColor }]}>
            <Text style={styles.categoryText}>{category}</Text>
          </View>
        </View>
        <Text style={styles.cardDescription}>{description}</Text>
        <View style={styles.cardFooter}>
          <Text style={styles.sizeText}>{size}</Text>
          <View style={styles.downloadButton}>
            <Download size={16} color={Colors.white} />
            <Text style={styles.downloadText}>Download</Text>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
}

export default function ResourcesScreen() {
  const insets = useSafeAreaInsets();

  const handleDownload = async (id: string, url: string, title: string) => {

    try {
      if (Platform.OS === 'web') {
        await WebBrowser.openBrowserAsync(url);
      } else {
        Alert.alert(
          'Download Started',
          `${title} is being downloaded. This is a demo - actual file download would happen here.`,
          [{ text: 'OK' }]
        );
      }
    } catch (error) {
      console.error('Download error:', error);
      Alert.alert(
        'Download Failed',
        'Unable to open the document. Please try again.',
        [{ text: 'OK' }]
      );
    }
  };

  return (
    <View style={styles.container}>
      <View style={[styles.header, { paddingTop: insets.top + 16 }]}>
        <View style={styles.headerIcon}>
          <BookOpen size={32} color={Colors.white} />
        </View>
        <Text style={styles.headerTitle}>Resource Center</Text>
        <Text style={styles.headerSubtitle}>
          Download essential manuals, guides, and reference materials
        </Text>
      </View>

      <FlatList
        data={mockPDFResources}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <PDFCard
            title={item.title}
            description={item.description}
            category={item.category}
            size={item.size}
            onPress={() => handleDownload(item.id, item.fileUrl, item.title)}
          />
        )}
        ListHeaderComponent={
          <View style={styles.infoBox}>
            <FileText size={20} color={Colors.nature.mediumGreen} />
            <Text style={styles.infoText}>
              All resources are available offline once downloaded. Tap any document to view or download.
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.gray[50],
  },
  header: {
    backgroundColor: Colors.nature.darkGreen,
    paddingHorizontal: 24,
    paddingBottom: 24,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
    ...Platform.select({
      ios: {
        shadowColor: Colors.black,
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
      },
      android: {
        elevation: 6,
      },
      web: {
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
      } as never,
    }),
  },
  headerIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 28,
    fontWeight: '800' as const,
    color: Colors.white,
    marginBottom: 8,
  },
  headerSubtitle: {
    fontSize: 15,
    color: Colors.white,
    opacity: 0.9,
    lineHeight: 22,
  },
  listContent: {
    padding: 16,
    paddingBottom: 100,
  },
  infoBox: {
    flexDirection: 'row',
    backgroundColor: Colors.nature.mediumGreen + '15',
    borderLeftWidth: 3,
    borderLeftColor: Colors.nature.mediumGreen,
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
    gap: 12,
    alignItems: 'flex-start',
  },
  infoText: {
    flex: 1,
    fontSize: 14,
    color: Colors.gray[700],
    lineHeight: 20,
  },
  card: {
    backgroundColor: Colors.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    flexDirection: 'row',
    ...Platform.select({
      ios: {
        shadowColor: Colors.black,
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
      },
      android: {
        elevation: 4,
      },
      web: {
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
      } as never,
    }),
  },
  iconContainer: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 16,
  },
  cardContent: {
    flex: 1,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
    gap: 8,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '700' as const,
    color: Colors.gray[900],
    flex: 1,
  },
  categoryBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },
  categoryText: {
    fontSize: 11,
    fontWeight: '700' as const,
    color: Colors.white,
  },
  cardDescription: {
    fontSize: 14,
    color: Colors.gray[600],
    lineHeight: 20,
    marginBottom: 12,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sizeText: {
    fontSize: 13,
    color: Colors.gray[500],
    fontWeight: '500' as const,
  },
  downloadButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.nature.darkGreen,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    gap: 6,
  },
  downloadText: {
    fontSize: 13,
    fontWeight: '600' as const,
    color: Colors.white,
  },
});
