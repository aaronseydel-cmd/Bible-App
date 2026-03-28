# Unveiled — Setup

## Install

```bash
cd unveiled
npm install
npm install @expo-google-fonts/cormorant-garamond @expo-google-fonts/cinzel
npx expo start
```

## Struktur

```
unveiled/
├── App.tsx                        ← Root (Fonts, Navigation)
├── src/
│   ├── constants/
│   │   ├── theme.ts               ← Farben, Fonts, Spacing
│   │   └── types.ts               ← TypeScript-Typen
│   ├── data/
│   │   └── strands.ts             ← Alle 11 Bildstränge
│   ├── components/
│   │   └── Navigation.tsx         ← Stack-Navigator
│   └── screens/
│       ├── SelectorScreen.tsx     ← Bildstrang-Auswahl
│       └── StoryScreen.tsx        ← Lektion (Placeholder)
```

## Stand

- [x] Selector: alle 11 Bildstränge als 2-Spalten-Grid
- [x] Thematische Hintergrundfarben pro Strang
- [x] Navigation Selector → Story
- [ ] StoryScreen: 5-Schritt-Flow (Slides)
- [ ] Reflexions-Slide mit Eingabe + Bibelvers
- [ ] Bearbeiten-Modus
- [ ] Streak-Tracking (AsyncStorage)
- [ ] Freemium-Gate (Lektion 4+)
