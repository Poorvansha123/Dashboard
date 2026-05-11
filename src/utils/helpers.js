/** Extract unique values from an array of objects by a key path like 'address.city' */
export const getUniqueValues = (arr, keyPath) => {
  const keys = keyPath.split('.');
  const values = arr.map((item) => keys.reduce((obj, k) => obj?.[k], item));
  return [...new Set(values)].filter(Boolean).sort();
};

/** Case-insensitive string includes check */
export const includes = (str = '', query = '') =>
  str.toLowerCase().includes(query.toLowerCase());
