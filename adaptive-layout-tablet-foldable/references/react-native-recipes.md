# React Native recipes

TypeScript, React Native 0.7x–0.8x, `react-native-safe-area-context` 5.x. Adapt names to the project; keep all breakpoints in one module. These are patterns, not a published package: type-check and test them in the target app.

## 1. Breakpoints and `useLayoutClass()`

```ts
// layout/breakpoints.ts
import { useWindowDimensions } from 'react-native';

export type WidthClass = 'compact' | 'medium' | 'expanded';
export type HeightClass = 'compact' | 'medium' | 'expanded';

export const WIDTH = { medium: 600, expanded: 840, large: 1200 } as const;
export const HEIGHT = { medium: 480, expanded: 900 } as const;

export const widthClassOf = (w: number): WidthClass =>
  w >= WIDTH.expanded ? 'expanded' : w >= WIDTH.medium ? 'medium' : 'compact';

export const heightClassOf = (h: number): HeightClass =>
  h >= HEIGHT.expanded ? 'expanded' : h >= HEIGHT.medium ? 'medium' : 'compact';

export function useLayoutClass() {
  // Re-renders on rotation, fold/unfold, Split View, Stage Manager and window resize.
  const { width, height, fontScale } = useWindowDimensions();
  const widthClass = widthClassOf(width);
  const heightClass = heightClassOf(height);
  return {
    width,
    height,
    fontScale,
    widthClass,
    heightClass,
    // Two panes need horizontal room AND enough height (not phone landscape).
    canShowTwoPanes: widthClass !== 'compact' && heightClass !== 'compact',
    prefersTwoPanes: widthClass === 'expanded' && heightClass !== 'compact',
    // Shell-level choice only: tab bar vs side rail/sidebar.
    navigation: widthClass === 'compact' ? 'bottomTabs' : 'rail',
  } as const;
}
```

Rules:
- Never read `Platform.isPad` / `interfaceIdiom` here. A unit test should feed widths 320, 599, 600, 839, 840, 1366 and heights 400, 479, 480, 900.
- `useWindowDimensions()` reports the app window (not the physical screen) and updates on change; `Dimensions.get` is a snapshot and must be read on every render if used at all ([RN Dimensions](https://reactnative.dev/docs/dimensions)).
- Consider `fontScale`: at large Dynamic Type / font scale, a medium window may need the compact layout. Example: `const effective = width / Math.max(1, fontScale * 0.85)` before classifying, tuned per app.

## 2. Container width (component-level sizing)

```tsx
// layout/useContainerWidth.ts
import { useCallback, useState } from 'react';
import type { LayoutChangeEvent } from 'react-native';

export function useContainerWidth(initial = 0) {
  const [width, setWidth] = useState(initial);
  const onLayout = useCallback((e: LayoutChangeEvent) => {
    const w = Math.round(e.nativeEvent.layout.width);
    setWidth(prev => (prev === w ? prev : w));
  }, []);
  return { width, onLayout };
}
```

Use this, not the window width, for grids and cards inside a pane.

## 3. Centered max-width content container

```tsx
// layout/ContentContainer.tsx
import React from 'react';
import { ScrollView, StyleSheet, View, type ViewProps } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

type Props = ViewProps & { maxWidth?: number; scroll?: boolean };

export function ContentContainer({ maxWidth = 720, scroll, style, children, ...rest }: Props) {
  const inner = <View style={[styles.inner, { maxWidth }, style]} {...rest}>{children}</View>;
  return (
    // Background goes edge to edge; content respects each edge's own inset.
    <SafeAreaView style={styles.fill} edges={['left', 'right']}>
      {scroll ? (
        <ScrollView contentContainerStyle={styles.scrollContent}>{inner}</ScrollView>
      ) : (
        inner
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  scrollContent: { flexGrow: 1 },
  inner: { width: '100%', alignSelf: 'center', paddingHorizontal: 16 },
});
```

`maxWidth` is a team heuristic (forms/reading ~600–720, content shells ~960–1200). Never derive horizontal padding from `insets.left` applied to both sides.

## 4. Adaptive grid

```tsx
// layout/AdaptiveGrid.tsx
import React from 'react';
import { FlatList, View, type ListRenderItem } from 'react-native';
import { useContainerWidth } from './useContainerWidth';

type Props<T> = {
  data: T[];
  minItemWidth?: number; // ~160–200 for cards
  gap?: number;
  maxColumns?: number;
  renderItem: (item: T, itemWidth: number) => React.ReactElement;
  keyExtractor: (item: T) => string;
};

export function AdaptiveGrid<T>({ data, minItemWidth = 180, gap = 12, maxColumns = 6, renderItem, keyExtractor }: Props<T>) {
  const { width, onLayout } = useContainerWidth();
  const columns = Math.max(1, Math.min(maxColumns, Math.floor((width + gap) / (minItemWidth + gap))));
  const itemWidth = width > 0 ? (width - gap * (columns - 1)) / columns : 0;
  const render: ListRenderItem<T> = ({ item }) => <View style={{ width: itemWidth }}>{renderItem(item, itemWidth)}</View>;

  return (
    <View style={{ flex: 1 }} onLayout={onLayout}>
      {width > 0 && (
        <FlatList
          key={`cols-${columns}`} // FlatList cannot change numColumns in place; remount the list only.
          data={data}
          numColumns={columns}
          renderItem={render}
          keyExtractor={keyExtractor}
          columnWrapperStyle={columns > 1 ? { gap } : undefined}
          contentContainerStyle={{ gap }}
        />
      )}
    </View>
  );
}
```

Changing `key` remounts the list and resets its scroll offset. If scroll position must survive a column change, keep the first visible item (`onViewableItemsChanged`) and call `scrollToIndex` after the remount. FlashList-style libraries may handle `numColumns` changes differently; check their docs.

## 5. Two-pane list/detail

State lives above the layout branch, so a size change only re-arranges.

```tsx
// screens/LessonsScreen.tsx
import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { useLayoutClass } from '../layout/breakpoints';

export function LessonsScreen({ navigation }: { navigation: any }) {
  const { prefersTwoPanes } = useLayoutClass();
  const [selectedId, setSelectedId] = useState<string | null>(null);

  if (prefersTwoPanes) {
    return (
      <View style={styles.row}>
        <View style={styles.list}>
          <LessonList selectedId={selectedId} onSelect={setSelectedId} />
        </View>
        <View style={styles.divider} />
        <View style={styles.detail}>
          {selectedId ? <LessonDetail id={selectedId} /> : <EmptyDetailPlaceholder />}
        </View>
      </View>
    );
  }

  // Single pane: list here; detail is a pushed route.
  return (
    <LessonList
      selectedId={null}
      onSelect={id => {
        setSelectedId(id);
        navigation.navigate('LessonDetail', { id });
      }}
    />
  );
}

const styles = StyleSheet.create({
  row: { flex: 1, flexDirection: 'row' },
  list: { width: 360, maxWidth: '40%' },
  divider: { width: StyleSheet.hairlineWidth, backgroundColor: '#0002' },
  detail: { flex: 1 },
});
```

Transitions to handle explicitly (Android canonical-layout behaviour):
- **Wide → narrow with a selection:** show the detail (navigate to the detail route once, `replace` rather than stacking duplicates), Back returns to the list.
- **Narrow detail → wide:** pop back to the list route and render two panes with `selectedId` highlighted. Derive `selectedId` from the route param when the detail route is focused.
- **Narrow list → wide:** two panes with the placeholder.
- Keep `selectedId` in a store or the parent navigator's params if the screen can unmount during the transition. [Inference] Rendering two different trees at a breakpoint remounts `LessonList`; keep scroll position in the list's own persisted state (e.g. `initialScrollIndex` from the store) if it matters.

Alternatives: React Navigation drawer with `drawerType: 'permanent'` on wide windows for a sidebar shell; the same `useLayoutClass().navigation` value decides tabs vs permanent drawer/rail. Check the navigation library's docs for its current API.

## 6. Supporting pane

```tsx
const { widthClass, heightClass } = useLayoutClass();
const side = widthClass !== 'compact' && heightClass !== 'compact';
const mainFlex = widthClass === 'expanded' ? 0.7 : 0.5;

return side ? (
  <View style={{ flex: 1, flexDirection: 'row' }}>
    <View style={{ flex: mainFlex }}><VideoPlayer /></View>
    <View style={{ flex: 1 - mainFlex }}><Transcript /></View>
  </View>
) : (
  <View style={{ flex: 1 }}>
    <VideoPlayer />
    <TranscriptSheetButton /> {/* or Transcript below the player */}
  </View>
);
```

Keep the player component instance stable across the switch if possible (same position in the tree) so playback is not restarted.

## 7. Modals and sheets on wide windows

```tsx
import { Modal, Platform, View, useWindowDimensions } from 'react-native';

function AdaptiveSheet({ visible, onClose, children }: { visible: boolean; onClose: () => void; children: React.ReactNode }) {
  const { width, height } = useWindowDimensions();
  const wide = width >= 600;

  if (Platform.OS === 'ios') {
    // iOS native sheet: page/form sheet are used on larger devices; full screen otherwise.
    return (
      <Modal visible={visible} presentationStyle={wide ? 'formSheet' : 'pageSheet'} animationType="slide" onRequestClose={onClose}>
        {children}
      </Modal>
    );
  }
  return (
    <Modal visible={visible} transparent animationType="fade" onRequestClose={onClose}>
      <View style={{ flex: 1, backgroundColor: '#0006', justifyContent: wide ? 'center' : 'flex-end', alignItems: 'center' }}>
        <View style={{ width: wide ? Math.min(560, width - 48) : '100%', maxHeight: wide ? height * 0.85 : height * 0.9, borderRadius: 16, overflow: 'hidden', backgroundColor: 'white' }}>
          {children}
        </View>
      </View>
    </Modal>
  );
}
```

RN `Modal.supportedOrientations` is ignored for `pageSheet`/`formSheet`, and is still limited by Info.plist ([RN Modal](https://reactnative.dev/docs/modal)). Bottom-sheet libraries: cap `maxWidth` and center on wide windows; read the library's own safe-area props.

## 8. Safe areas

```tsx
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

// Preferred: native, no bridge delay on rotation.
<SafeAreaView edges={{ top: 'additive', left: 'additive', right: 'additive', bottom: 'maximum' }} style={{ flex: 1, paddingBottom: 16 }} />

// When you must compute: use each edge's own value.
const insets = useSafeAreaInsets();
const style = { paddingLeft: insets.left + 16, paddingRight: insets.right + 16 }; // never insets.left twice
```

- Wrap the app in `<SafeAreaProvider initialMetrics={initialWindowMetrics}>` once (not per screen, unless the provider never remounts).
- `useSafeAreaInsets()` is asynchronous and can lag slightly while rotating; prefer `SafeAreaView` ([library docs](https://github.com/AppAndFlow/react-native-safe-area-context)).
- `useSafeAreaFrame()` gives the provider frame and can replace `Dimensions` inside the provider.
- Insets may change with no size change (a bar appearing, iPhone Duo pose). Never store them.

## 9. Hinge / posture (optional enhancement)

`expo-hinge` exposes `useHinge()` → `{ angle, status: 'closed' | 'partiallyOpen' | 'fullyOpen' | 'unknown' } | null` on Android foldables (API 30+) and iPhone Duo (iOS 27.1+, Xcode 27.1+). Bare React Native apps must install `expo` first. Android never reports `closed`. Its docs say to use hinge state for interactions and effects, not layout ([expo-hinge](https://docs.expo.dev/versions/latest/sdk/hinge/)).

```tsx
import { useHinge } from 'expo-hinge';

function PlayerControlsPlacement() {
  const hinge = useHinge();
  const tabletopLike = hinge?.status === 'partiallyOpen'; // enhancement only
  return tabletopLike ? <ControlsOnLowerHalf /> : <DefaultControls />;
}
```

Always render a correct layout when `hinge` is `null`. Android-only alternative: `@logicwind/react-native-fold-detection` (`isTableTop`, `isBook`, `isFlat`) [Unverified maintenance status].

## 10. Inputs

- Hit targets: min 44×44pt (iOS) / 48×48dp (Android); use `hitSlop` for small icons, but prefer larger visual targets on tablets.
- Keyboard: `TextInput` `returnKeyType`, `onSubmitEditing`, `blurOnSubmit`; test with a hardware keyboard attached/detached; no layout that assumes the software keyboard is present (`KeyboardAvoidingView` must handle zero-height keyboards).
- Pointer: `Pressable` exposes `onHoverIn`/`onHoverOut`; platform support varies by RN version — verify on device; never make hover the only way to reveal an action.
- Text: allow `fontScale`; do not set `allowFontScaling={false}` to fix layout.
