import { Link, Stack, useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Image, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";


// "name":"venusaur","url":"https://pokeapi.co/api/v2/pokemon/3/"}

interface Pokemon {
  name: string;
  image: string;
  imageBack: string;
  types: PokemonType[];
}

interface PokemonType {
  type: {
    name: string;
    url: string;
  };
}

export const colorsByType: Record<string, string> = {
  normal: "#A8A77A",
  fire: "#EE8130",
  water: "#6390F0",
  electric: "#F7D02C",
  grass: "#7AC74C",
  ice: "#96D9D6",
  fighting: "#C22E28",
  poison: "#A33EA1",
  ground: "#E2BF65",
  flying: "#A98FF3",
  psychic: "#F95587",
  bug: "#A6B91A",
  rock: "#B6A136",
  ghost: "#735797",
  dragon: "#6F35FC",
  dark: "#705746",
  steel: "#B7B7CE",
  fairy: "#D685AD"
};



export default function Index() {
  const [pokemons, setPokemons] = useState<Pokemon[]> ([]);
  const [searchTerm, setSearchTerm] = useState("");
  const router = useRouter();
  const params = useLocalSearchParams<{ types?: string | string[] }>();

  const selectedTypes = (Array.isArray(params.types) ? params.types[0] : params.types ?? "")
    .split(",")
    .map((type) => type.trim().toLowerCase())
    .filter(Boolean);
 
  console.log(JSON.stringify(pokemons[0], null, 2));

  useEffect(() => {
    // fetch pokemon
      fetchPokemons();
  }, []);

  async function fetchPokemons() {
    try {
      const response = await fetch(
        "https://pokeapi.co/api/v2/pokemon/?limit=151"
      );
        const data = await response.json();
        
        // fetch details for each pokemon
        const detailedPokemons = await Promise.all(
          data.results.map(async (pokemon: any) => {
            const res = await fetch(pokemon.url);
            const details = await res.json() 
            return {
              name: pokemon.name,
              image: details.sprites.front_default,
              imageBack: details.sprites.back_default,
              types: details.types // main sprite
            }
          })
        );
        
        
        console.log(detailedPokemons);
        setPokemons(detailedPokemons);
    } catch (e) {
      console.log(e);
  }
}

  const filteredPokemons = pokemons.filter((pokemon) => {
    const nameMatches = pokemon.name.toLowerCase().includes(searchTerm.trim().toLowerCase());
    const typeMatches =
      selectedTypes.length === 0 ||
      pokemon.types.some((pokemonType) => selectedTypes.includes(pokemonType.type.name.toLowerCase()));

    return nameMatches && typeMatches;
  });

  return (
    <ScrollView
      contentContainerStyle={{
        gap: 16,
        padding: 16,
        }}
    >
      <Stack.Screen
        options={{
          title: "Pokedex",
          headerLeft: () => (
            <Pressable
              onPress={() =>
                router.push({
                  pathname: "/categories",
                  params: { types: selectedTypes.join(",") },
                })
              }
              style={styles.filterButton}
              accessibilityRole="button"
              accessibilityLabel="Open type filters"
            >
              <View style={styles.filterBar} />
              <View style={styles.filterBar} />
              <View style={styles.filterBar} />
            </Pressable>
          ),
        }}
      />

      <TextInput
        value={searchTerm}
        onChangeText={setSearchTerm}
        placeholder="Search Pokemon..."
        autoCapitalize="none"
        autoCorrect={false}
        style={styles.searchInput}
      />

      {selectedTypes.length > 0 && (
        <Text style={styles.activeFilters}>
          Types: {selectedTypes.join(", ")}
        </Text>
      )}

      {filteredPokemons.map((pokemon) => (
        <Link key={pokemon.name} 
          href={{pathname: "/details", params: { name: pokemon.name}}}
          style={{
            backgroundColor: colorsByType[pokemon.types[0].type.name as keyof typeof colorsByType] +70 || "grey",
            padding: 20,
            borderRadius: 20,            
         }} 
        >
        <View 
         >
          <Text style={styles.name}>{pokemon.name}</Text>
          <Text style={styles.type}>{pokemon.types[0].type.name}</Text>
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-around",
                gap: 20,
              }}
            >
            <Image
              source={{ uri: pokemon.image }}
              style={{ width: 150, height: 150,}}
            />
            <Image
              source={{ uri: pokemon.imageBack }}
              style={{ width: 150, height: 150 }}
            />
            </View>
        </View>
        </Link>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  name: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    textTransform: "capitalize",
  },
  type: {
    fontSize: 20,
    fontWeight: "bold",
    color: "gray",
    textAlign: "center",
  },
  searchInput: {
    borderWidth: 1,
    borderColor: "#d1d5db",
    backgroundColor: "#fff",
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 16,
  },
  filterButton: {
    width: 32,
    height: 32,
    justifyContent: "center",
    alignItems: "center",
    gap: 4,
    marginRight: 10,
  },
  filterBar: {
    width: 18,
    height: 2,
    backgroundColor: "#111827",
    borderRadius: 2,
  },
  activeFilters: {
    fontSize: 14,
    color: "#374151",
    textTransform: "capitalize",
  },
});
