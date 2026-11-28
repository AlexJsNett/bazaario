import { describe, expect, it } from 'vitest';
import type { Product } from '@/types/product';
import { getProductById, getProductsByIds, getRecommendations } from './products';

const make = (id: number, category = 'Tablets', rating = 4): Product => ({
  id,
  title: `Product ${id}`,
  category,
  price: 10,
  rating,
  image: `images/${id}.png`,
  description: 'Description',
});

describe('getProductById', () => {
  it('returns the product with the given id', () => {
    const products = [make(1), make(2), make(3)];
    expect(getProductById(products, 2)).toBe(products[1]);
  });

  it('returns undefined when the id is not found', () => {
    expect(getProductById([make(1)], 99)).toBeUndefined();
  });

  it('returns undefined for an empty list', () => {
    expect(getProductById([], 1)).toBeUndefined();
  });

  it('does not mutate the input', () => {
    const products = [make(1), make(2)];
    const snapshot = structuredClone(products);
    getProductById(products, 1);
    expect(products).toEqual(snapshot);
  });
});

describe('getRecommendations', () => {
  const ids = (list: Product[]) => list.map((product) => product.id);

  it('takes the same category, best rating first, without the product itself', () => {
    const products = [make(1, 'A', 4), make(2, 'A', 3), make(3, 'A', 5), make(4, 'B', 5)];
    expect(ids(getRecommendations(products, products[0], 2))).toEqual([3, 2]);
  });

  it('fills the rest with the best of other categories', () => {
    const products = [make(1, 'A'), make(2, 'A', 3), make(3, 'B', 4), make(4, 'C', 5)];
    expect(ids(getRecommendations(products, products[0], 3))).toEqual([2, 4, 3]);
  });

  it('returns fewer than the limit when there are not enough products', () => {
    const products = [make(1), make(2)];
    expect(ids(getRecommendations(products, products[0]))).toEqual([2]);
  });

  it('returns an empty array for a limit of 0 and does not mutate', () => {
    const products = [make(1), make(2)];
    const snapshot = structuredClone(products);
    expect(getRecommendations(products, products[0], 0)).toEqual([]);
    expect(products).toEqual(snapshot);
  });
});

describe('getProductsByIds', () => {
  it('returns the products in the order of the ids', () => {
    const products = [make(1), make(2), make(3)];
    expect(getProductsByIds(products, [3, 1])).toEqual([products[2], products[0]]);
  });

  it('skips unknown ids and returns an empty list for no ids', () => {
    const products = [make(1)];
    expect(getProductsByIds(products, [9, 1])).toEqual([products[0]]);
    expect(getProductsByIds(products, [])).toEqual([]);
  });

  it('does not change the input', () => {
    const products = [make(1), make(2)];
    const ids = [2, 1];
    getProductsByIds(products, ids);
    expect(products.map((p) => p.id)).toEqual([1, 2]);
    expect(ids).toEqual([2, 1]);
  });
});

describe('getRecommendations: edge cases', () => {
  it('returns an empty array for an empty list', () => {
    const products: Product[] = [make(1, 'A', 4)];
    expect(getRecommendations([], products[0])).toEqual([]);
  });
});
