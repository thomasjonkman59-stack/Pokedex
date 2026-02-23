import { useLocalSearchParams, useRouter } from "expo-router";
import { useMemo, useState } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";

const POKEMON_TYPES = [
  "normal",
  "fire",
  "water",
  "electric",
  "grass",
  "ice",
  "fighting",
  "poison",
  "ground",
  "flying",
  "psychic",
  "bug",
  "rock",
  "ghost",
  "dragon",
  "dark",
  "steel",
  "fairy",
];

export default function Categories() {
  const router = useRouter();
  const params = useLocalSearchParams<{ types?: string | string[] }>();

  const initialTypes = useMemo(
    () =>
      (Array.isArray(params.types) ? params.types[0] : params.types ?? "")
        .split(",")
        .map((type) => type.trim().toLowerCase())
        .filter(Boolean),
    [params.types]
  );

  const [selectedTypes, setSelectedTypes] = useState<string[]>(initialTypes);

  function toggleType(type: string) {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((item) => item !== type) : [...prev, type]
    );
  }

  function applyFilters() {
    router.replace({
      pathname: "/",
      params: selectedTypes.length > 0 ? { types: selectedTypes.join(",") } : {},
    });
  }

  function clearFilters() {
    setSelectedTypes([]);
    router.replace("/");
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Filter by Type</Text>

      <ScrollView contentContainerStyle={styles.typesGrid}>
        {POKEMON_TYPES.map((type) => {
          const isSelected = selectedTypes.includes(type);
          return (
            <Pressable
              key={type}
              onPress={() => toggleType(type)}
              style={[styles.typeChip, isSelected && styles.typeChipSelected]}
            >
              <Text style={[styles.typeChipText, isSelected && styles.typeChipTextSelected]}>
                {type}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      <View style={styles.actionsRow}>
        <Pressable onPress={clearFilters} style={[styles.actionButton, styles.clearButton]}>
          <Text style={styles.clearButtonText}>Clear</Text>
        </Pressable>
        <Pressable onPress={applyFilters} style={[styles.actionButton, styles.applyButton]}>
          <Text style={styles.applyButtonText}>Apply</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    gap: 14,
    backgroundColor: "#ffffff",
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
  },
  typesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  typeChip: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: "#f9fafb",
  },
  typeChipSelected: {
    backgroundColor: "#111827",
    borderColor: "#111827",
  },
  typeChipText: {
    textTransform: "capitalize",
    color: "#111827",
    fontWeight: "600",
  },
  typeChipTextSelected: {
    color: "#ffffff",
  },
  actionsRow: {
    flexDirection: "row",
    gap: 12,
  },
  actionButton: {
    flex: 1,
    borderRadius: 10,
    paddingVertical: 12,
    alignItems: "center",
  },
  clearButton: {
    borderWidth: 1,
    borderColor: "#9ca3af",
    backgroundColor: "#ffffff",
  },
  clearButtonText: {
    color: "#374151",
    fontWeight: "600",
  },
  applyButton: {
    backgroundColor: "#111827",
  },
  applyButtonText: {
    color: "#ffffff",
    fontWeight: "700",
  },
});
