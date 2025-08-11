import * as Location from 'expo-location';
import { useEffect, useState } from 'react';

type LocState = { location: Location.LocationObject | null; granted: boolean | null; error?: string };

export default function useLocation(): LocState {
  const [state, setState] = useState<LocState>({ location: null, granted: null });

  useEffect(() => {
    (async () => {
      try {
        const { status } = await Location.requestForegroundPermissionsAsync();
        if (status !== 'granted') {
          setState({ location: null, granted: false, error: 'Permission denied' });
          return;
        }
        const location = await Location.getCurrentPositionAsync({});
        setState({ location, granted: true });
      } catch (e: any) {
        setState({ location: null, granted: false, error: e?.message || 'Location error' });
      }
    })();
  }, []);

  return state;
}
