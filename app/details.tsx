import { Stack, useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Image, ScrollView, StyleSheet, Text, View } from "react-native";

interface PokemonStat {
    base_stat: number;
    stat: {
        name: string;
    }
}

interface PokemonType {
    type: {
        name: string;
    };
}

interface PokemonDetails {
    name: string;
    image: string;
    types: PokemonType[];
    stats: PokemonStat[];
    moves: string[];
}

export default function Details() {
    const params = useLocalSearchParams();
    const name = params.name as string;

    const [pokemon, setPokemon] = useState<PokemonDetails | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        if (!name) return;

        async function fetchPokemonDetails() {
            try {
                const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${name}`);
                const data = await response.json();
                setPokemon({
                    name: data.name,
                    image: data.sprites.front_shiny,
                    types: data.types,
                    stats: data.stats,
                    moves: data.moves.slice(0, 4).map((m: any) => m.move.name),
                });
            } catch (error) {
                console.log(error);
            } finally {
                setLoading(false);
            }
        }

        fetchPokemonDetails();
    }, [name]);

    if (loading) {
        return (
            <View style={styles.centerScreen}>
                <ActivityIndicator size="large" />
            </View>
        );
    }
    if (!pokemon) {
        return (
            <View style={styles.centerScreen}>
                <Text>Pokemon not found.</Text>
            </View>
        );
    }

    return (
        <ScrollView contentContainerStyle={styles.container}>
            <Stack.Screen options={{ headerTitle: "" }} />

            <View style={styles.card}>
                <Text style={styles.name}>{pokemon.name}</Text>

                <Image
                    source={{ uri: pokemon.image }}
                    style={styles.image}
                />

                <Text style={styles.sectionTitle}>Types</Text>
                <View style={styles.chipsRow}>
                    {pokemon.types.map((t, index) => (
                        <View key={index} style={styles.chip}>
                            <Text style={styles.chipText}>{t.type.name}</Text>
                        </View>
                    ))}
                </View>

                <Text style={styles.sectionTitle}>Stats</Text>
                {pokemon.stats.map((stat, index) => (
                    <Text key={index} style={styles.lineText}>
                        {stat.stat.name}: {stat.base_stat}
                    </Text>
                ))}

                <Text style={styles.sectionTitle}>Moves</Text>
                {pokemon.moves.map((move, index) => (
                    <Text key={index} style={styles.lineText}>
                        {move.replace("-", " ")}
                    </Text>
                ))}
            </View>
        </ScrollView>
    );
}
const styles = StyleSheet.create({
    centerScreen: {
        flex: 1,
        justifyContent: "center",
        alignItems: "center",
    },
    container: {
        flexGrow: 1,
        padding: 20,
        justifyContent: "center",
        alignItems: "center",
    },
    card: {
        width: "100%",
        maxWidth: 420,
        backgroundColor: "#ffffff",
        borderRadius: 16,
        padding: 20,
        alignItems: "center",
        shadowColor: "#000",
        shadowOpacity: 0.1,
        shadowRadius: 8,
        shadowOffset: { width: 0, height: 4 },
        elevation: 4,
    },
    name: {
        fontSize: 30,
        fontWeight: "700",
        textTransform: "capitalize",
        textAlign: "center",
        marginBottom: 10,
    },
    image: {
        width: 170,
        height: 170,
        marginBottom: 10,
    },
    sectionTitle: {
        marginTop: 12,
        marginBottom: 8,
        fontWeight: "700",
        fontSize: 18,
        textAlign: "center",
    },
    chipsRow: {
        flexDirection: "row",
        flexWrap: "wrap",
        gap: 8,
        justifyContent: "center",
    },
    chip: {
        paddingHorizontal: 12,
        paddingVertical: 6,
        borderRadius: 999,
        backgroundColor: "#f0f0f0",
    },
    chipText: {
        fontWeight: "600",
        textTransform: "capitalize",
    },
    lineText: {
        fontSize: 16,
        textTransform: "capitalize",
        textAlign: "center",
        marginBottom: 4,
    },
});


