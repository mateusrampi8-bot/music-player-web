import { createContext, useContext, useState, useEffect, useReducer } from 'react';

// Define the shape of a track
export interface Track {
  id: string;
  name: string;
  artist: string;
  album: string;
  duration: number; // in seconds
  url: string; // URL to the audio file (blob URL or from IndexedDB)
  file: File; // the original file (for re-uploading if needed)
}

// Initial state for the music player
interface PlayerState {
  currentTrack: Track | null;
  isPlaying: boolean;
  volume: number;
  muted: boolean;
}

// Initial state for the library
interface LibraryState {
  tracks: Track[];
  playlists: { id: string; name: string; trackIds: string[] }[];
}

// Combined state
interface AppState {
  library: LibraryState;
  player: PlayerState;
}

// Action types for the reducer
type Action =
  | { type: 'SET_TRACKS'; payload: Track[] }
  | { type: 'ADD_TRACK'; payload: Track }
  | { type: 'REMOVE_TRACK'; payload: string } // trackId
  | { type: 'SET_CURRENT_TRACK'; payload: Track | null }
  | { type: 'PLAY' }
  | { type: 'PAUSE' }
  | { type: 'TOGGLE_PLAY' }
  | { type: 'SET_VOLUME'; payload: number }
  | { type: 'TOGGLE_MUTE' }
  | { type: 'ADD_PLAYLIST'; payload: { name: string } }
  | { type: 'ADD_TO_PLAYLIST'; payload: { playlistId: string; trackId: string } }
  | { type: 'REMOVE_FROM_PLAYLIST'; payload: { playlistId: string; trackId: string } };

// Initial state
const initialState: AppState = {
  library: {
    tracks: [],
    playlists: [],
  },
  player: {
    currentTrack: null,
    isPlaying: false,
    volume: 0.8,
    muted: false,
  },
};

// Reducer function
function appReducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'SET_TRACKS':
      return {
        ...state,
        library: {
          ...state.library,
          tracks: action.payload,
        },
      };
    case 'ADD_TRACK':
      return {
        ...state,
        library: {
          ...state.library,
          tracks: [...state.library.tracks, action.payload],
        },
      };
    case 'REMOVE_TRACK':
      return {
        ...state,
        library: {
          ...state.library,
          tracks: state.library.tracks.filter(track => track.id !== action.payload),
        },
      };
    case 'SET_CURRENT_TRACK':
      return {
        ...state,
        player: {
          ...state.player,
          currentTrack: action.payload,
        },
      };
    case 'PLAY':
      return {
        ...state,
        player: {
          ...state.player,
          isPlaying: true,
        },
      };
    case 'PAUSE':
      return {
        ...state,
        player: {
          ...state.player,
          isPlaying: false,
        },
      };
    case 'TOGGLE_PLAY':
      return {
        ...state,
        player: {
          ...state.player,
          isPlaying: !state.player.isPlaying,
        },
      };
    case 'SET_VOLUME':
      return {
        ...state,
        player: {
          ...state.player,
          volume: action.payload,
          muted: false, // unmuting when setting volume
        },
      };
    case 'TOGGLE_MUTE':
      return {
        ...state,
        player: {
          ...state.player,
          muted: !state.player.muted,
        },
      };
    case 'ADD_PLAYLIST':
      return {
        ...state,
        library: {
          ...state.library,
          playlists: [
            ...state.library.playlists,
            {
              id: crypto.randomUUID(),
              name: action.payload.name,
              trackIds: [],
            },
          ],
        },
      };
    case 'ADD_TO_PLAYLIST':
      return {
        ...state,
        library: {
          ...state.library,
          playlists: state.library.playlists.map(playlist =>
            playlist.id === action.payload.playlistId
              ? {
                  ...playlist,
                  trackIds: [...playlist.trackIds, action.payload.trackId],
                }
              : playlist
          ),
        },
      };
    case 'REMOVE_FROM_PLAYLIST':
      return {
        ...state,
        library: {
          ...state.library,
          playlists: state.library.playlists.map(playlist =>
            playlist.id === action.payload.playlistId
              ? {
                  ...playlist,
                  trackIds: playlist.trackIds.filter(id => id !== action.payload.trackId),
                }
              : playlist
          ),
        },
      };
    default:
      return state;
  }
}

// Create the context
const AppContext = createContext<{
  state: AppState;
  dispatch: React.Dispatch<Action>;
}>({
  state: initialState,
  dispatch: () => null,
});

// Provider component
export const AppProvider = ({ children }: { children: React.ReactNode }) => {
  const [state, dispatch] = useReducer(appReducer, initialState);

  // Load tracks from IndexedDB on startup
  useEffect(() => {
    // We'll implement this in the hook
    // For now, we'll leave it empty and handle in the hook
  }, []);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
};

// Custom hook to use the app context
export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};