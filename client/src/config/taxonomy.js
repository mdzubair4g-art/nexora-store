import taxonomy from '../../../shared/taxonomy.json';

export const DEPARTMENTS = taxonomy.departments;
export const CURATED_COLLECTIONS = taxonomy.collections;
export const DEPARTMENT_NAMES = taxonomy.departments.map(d => d.name);
export const COLLECTION_NAMES = taxonomy.collections.map(c => c.name);
