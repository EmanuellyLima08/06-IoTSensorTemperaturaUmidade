import React, { memo } from "react";
import { View, Text, StyleSheet } from "react-native";
import { useTheme } from "../hooks/useTheme";

const SensorCard = (props) => {
  const styles = createStyles(useTheme());

  return (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <View style={styles.icon}>
          <Text style={styles.iconText}>{props.icon}</Text>
        </View>
        <Text style={styles.cardTitle}>{props.title}</Text>
      </View>
      <View style={styles.valueDisplay}>
        <Text style={styles.value}>
          {props.value !== null ? props.value.toFixed(1) : "--"}
        </Text>
        <Text style={styles.unit}>{props.unit}</Text>
      </View>
      <View style={styles.progressBar}>
        <View style={styles.progressFill} />
      </View>
      <View style={styles.stats}>
        <View style={styles.stat}>
          <Text style={styles.statLabel}>Mínima</Text>
          <Text style={styles.statValue}>
            {props.min !== null
              ? `${props.min.toFixed(1)}${props.unit}`
              : `--${props.unit}`}
          </Text>
        </View>
        <View style={styles.stat}>
          <Text style={styles.statLabel}>Máxima</Text>
          <Text style={styles.statValue}>
            {props.max !== null
              ? `${props.max.toFixed(1)}${props.unit}`
              : `--${props.unit}`}
          </Text>
        </View>
      </View>
    </View>
  );
};

const createStyles = (theme) =>
    StyleSheet.create({
      card: {
        flex: 1,
        backgroundColor: theme.card,
        borderRadius: 16,
        padding: 20,
        marginTop: 12,
        marginBottom: 12,
        shadowColor: theme.buttonPrimary, // sombra rosa neon
        shadowOffset: { width: 0, height: 3 },
        shadowOpacity: 0.25,
        shadowRadius: 6,
        elevation: 6,
      },
  
      cardHeader: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 12,
      },
  
      icon: {
        width: 40,
        height: 40,
        borderRadius: 20,
        backgroundColor:
          theme.iconBackground || "rgba(255, 79, 163, 0.15)", // rosa transparente
        alignItems: "center",
        justifyContent: "center",
        marginRight: 10,
      },
  
      iconText: {
        fontSize: 20,
        color: theme.buttonPrimary, // rosa neon
      },
  
      cardTitle: {
        fontSize: 18,
        fontWeight: "bold",
        color: theme.buttonPrimary, // rosa neon
      },
  
      valueDisplay: {
        flexDirection: "row",
        alignItems: "flex-end",
        marginBottom: 12,
      },
  
      value: {
        fontSize: 32,
        fontWeight: "bold",
        color: theme.text, // preto no light, branco no dark
        marginRight: 6,
      },
  
      unit: {
        fontSize: 16,
        color: theme.secondaryText || "rgba(255, 79, 163, 0.6)", // rosa claro
      },
  
      progressBar: {
        height: 8,
        borderRadius: 6,
        backgroundColor: theme.progressBackground || "rgba(255, 79, 163, 0.2)",
        overflow: "hidden",
        marginBottom: 12,
      },
  
      progressFill: {
        height: "100%",
        width: "70%",
        backgroundColor: theme.buttonPrimary, // rosa neon
        borderRadius: 6,
      },
  
      stats: {
        flexDirection: "row",
        justifyContent: "space-between",
      },
  
      stat: {
        alignItems: "center",
      },
  
      statLabel: {
        fontSize: 14,
        color: theme.secondaryText || "rgba(255, 79, 163, 0.6)",
        marginBottom: 4,
      },
  
      statValue: {
        fontSize: 16,
        fontWeight: "600",
        color: theme.text,
      },
    });
  
      


export default memo(SensorCard);
