export type BgKey =
  | 'water' | 'desert' | 'green'
  | 'night' | 'warm'  | 'cool'
  | 'purple'| 'dark';

export interface Strand {
  n:      number;
  name:   string;
  key:    string;   // Jesus-Satz
  keyRef: string;
  bg:     BgKey;    // thematische Hintergrundfarbe
  rq:     string;   // Reflexionsfrage
}

export type RootStack = {
  Cover:    undefined;
  Selector: undefined;
  Story:    { strandIndex: number };
};
