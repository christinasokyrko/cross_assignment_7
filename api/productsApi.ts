// Fetch API is used instead of Axios to avoid adding an extra dependency
const API_URL = 'https://dummyjson.com/products/category/womens-dresses';

export type Product = {
  id: number;
  title: string;
  price: number;
  description: string;
  thumbnail: string;
  images: string[];
};

// Sends GET request to public REST API and returns product list
export const fetchProducts = async (): Promise<Product[]> => {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error('Server response was not successful');
    }

    const data = await response.json();

    return data.products;
  } catch (error) {
    // Error is thrown to the screen component where it can be displayed to user
    throw new Error('Unable to load products');
  }
};


