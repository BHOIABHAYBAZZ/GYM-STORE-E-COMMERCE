import db from "../../db.json";

export function getProducts(resource) {
  const key = String(resource || "").replace(/^\//, "");
  return Array.isArray(db[key]) ? db[key] : [];
}

export function getProduct(resource, id) {
  const products = getProducts(resource);
  return products.find((item) => String(item.id) === String(id)) || null;
}
