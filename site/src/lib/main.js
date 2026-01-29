import { getPlaces, searchPlaces } from "@/lib/firebase/firestore";

export const getCatalogData = async () => {
  return await getPlaces();
};

export const filterCatalog = async (term) => {
  if (!term) return await getPlaces();
  return await searchPlaces(term);
};
