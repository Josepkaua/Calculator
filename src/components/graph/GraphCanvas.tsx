import { useRef } from 'react';
import { PanResponder, StyleSheet, Text, View } from 'react-native';
import Svg, { Line, Path } from 'react-native-svg';

import { toSvgPath, type PlotPoint } from '@/lib/plot';
import { colors } from '@/theme/colors';

const WIDTH = 300;
const HEIGHT = 220;
const MIN_PINCH_SCALE = 0.05;

interface TouchPoint {
  pageX: number;
  pageY: number;
}

interface GraphCanvasProps {
  points: PlotPoint[];
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  onRangeChange: (xMin: number, xMax: number) => void;
}

function touchDistance(touches: TouchPoint[]): number {
  const [a, b] = touches;
  return Math.hypot(a.pageX - b.pageX, a.pageY - b.pageY);
}

export function GraphCanvas({ points, xMin, xMax, yMin, yMax, onRangeChange }: GraphCanvasProps) {
  const gestureStart = useRef<{ xMin: number; xMax: number; pinchDistance: number | null }>({
    xMin,
    xMax,
    pinchDistance: null,
  });

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: (evt) => {
        const touches = evt.nativeEvent.touches as TouchPoint[];
        gestureStart.current = {
          xMin,
          xMax,
          pinchDistance: touches.length === 2 ? touchDistance(touches) : null,
        };
      },
      onPanResponderMove: (evt, gestureState) => {
        const touches = evt.nativeEvent.touches as TouchPoint[];
        const start = gestureStart.current;
        const range = start.xMax - start.xMin;

        if (touches.length === 2) {
          const distance = touchDistance(touches);
          if (!start.pinchDistance) {
            gestureStart.current = { ...start, pinchDistance: distance };
            return;
          }
          const scale = Math.max(distance / start.pinchDistance, MIN_PINCH_SCALE);
          const mid = (start.xMin + start.xMax) / 2;
          const newHalf = range / 2 / scale;
          onRangeChange(mid - newHalf, mid + newHalf);
        } else {
          const deltaData = (gestureState.dx / WIDTH) * range;
          onRangeChange(start.xMin - deltaData, start.xMax - deltaData);
        }
      },
      onPanResponderRelease: () => {
        gestureStart.current = { xMin, xMax, pinchDistance: null };
      },
    })
  ).current;

  const path = toSvgPath(points, xMin, xMax, yMin, yMax, WIDTH, HEIGHT);
  const hasValidPoints = points.some((p) => p.y !== null);

  const zeroX = xMin < 0 && xMax > 0 ? ((0 - xMin) / (xMax - xMin)) * WIDTH : null;
  const zeroY = yMin < 0 && yMax > 0 ? HEIGHT - ((0 - yMin) / (yMax - yMin)) * HEIGHT : null;

  return (
    <View>
      <View style={styles.container} {...panResponder.panHandlers}>
        <Svg width="100%" height="100%" viewBox={`0 0 ${WIDTH} ${HEIGHT}`}>
          {zeroY !== null && (
            <Line x1={0} y1={zeroY} x2={WIDTH} y2={zeroY} stroke={colors.border} strokeWidth={1} />
          )}
          {zeroX !== null && (
            <Line x1={zeroX} y1={0} x2={zeroX} y2={HEIGHT} stroke={colors.border} strokeWidth={1} />
          )}
          {hasValidPoints && <Path d={path} stroke={colors.fnBgActive} strokeWidth={2} fill="none" />}
        </Svg>
        {!hasValidPoints && (
          <View style={styles.errorOverlay} pointerEvents="none">
            <Text style={styles.errorText}>Função inválida neste intervalo</Text>
          </View>
        )}
      </View>
      <View style={styles.axisLabels}>
        <Text style={styles.axisLabel}>x: {xMin.toFixed(1)} … {xMax.toFixed(1)}</Text>
        <Text style={styles.axisLabel}>y: {yMin.toFixed(1)} … {yMax.toFixed(1)}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    aspectRatio: WIDTH / HEIGHT,
    backgroundColor: colors.displayBg,
    borderRadius: 12,
    overflow: 'hidden',
  },
  errorOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 24,
  },
  errorText: {
    color: colors.error,
    fontSize: 13,
    textAlign: 'center',
  },
  axisLabels: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  axisLabel: {
    color: colors.textHistory,
    fontSize: 11,
  },
});
