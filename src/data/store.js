import db from "../../db.json";

export const getCollection = (category) => {
  const value = db?.[category];
  return Array.isArray(value) ? value : [];
};

export const getProduct = (category, id) => {
  const items = getCollection(category);
  return items.find((item) => String(item.id) === String(id)) || null;
};

export const getFeaturedProducts = (limit = 3) => getCollection("data").slice(0, limit);
