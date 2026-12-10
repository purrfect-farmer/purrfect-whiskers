/** A hook for whether a persisted zustand store has loaded */
export default function useStoreHydrated(useStore) {
  return useStore((state) => state._hasHydrated);
}
