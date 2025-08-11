import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Circle, Text as SvgText, G } from 'react-native-svg';
import { useTheme } from '../../../context/ThemeContext';

interface PulseZoneProps {
  activityLevel: number; // 0-100
}

const PulseZone: React.FC<PulseZoneProps> = ({ activityLevel }) => {
  const { themeColors } = useTheme();

  const size = 120;
  const strokeWidth = 12;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;

  const clamp = (v: number) => Math.max(0, Math.min(100, v));
  const pct = clamp(activityLevel);
  const dashOffset = circumference - (pct / 100) * circumference;

  const getStatusColor = () => {
    if (pct < 30) return themeColors.colors.error;
    if (pct < 70) return themeColors.colors.warning;
    return themeColors.colors.success;
  };

  return (
    <View style={styles.container}>
      <Svg width={size} height={size}>
        <G rotation="-90" origin={`${size / 2}, ${size / 2}`}>
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={themeColors.colors.surfaceVariant}
            strokeWidth={strokeWidth}
            fill="none"
          />
          <Circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={getStatusColor()}
            strokeWidth={strokeWidth}
            fill="none"
            strokeDasharray={`${circumference} ${circumference}`}
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
          />
        </G>

        <SvgText
          x={size / 2}
          y={size / 2 + 8}
          fontSize="24"
          fontWeight="bold"
          fill={themeColors.colors.text}
          textAnchor="middle"
        >
          {pct}%
        </SvgText>
      </Svg>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { alignItems: 'center', justifyContent: 'center' },
});

export default PulseZone;
