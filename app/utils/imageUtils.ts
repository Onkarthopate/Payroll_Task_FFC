import { Category, Product } from "../Type/Type";

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://178.18.241.165:9097/api';

export const IMAGE_BASE_URL = process.env.NEXT_PUBLIC_IMAGE_BASE_URL || 
  (API_BASE_URL.includes('/api') ? API_BASE_URL.replace('/api', '') : API_BASE_URL);

export const getProductImage = (product: Product): string | null => {
  if (product.image) {
    return product.image.startsWith('http') ? product.image : `${IMAGE_BASE_URL}${product.image}`;
  }
  
  if (product.images && Array.isArray(product.images) && product.images.length > 0) {
    const firstImage = product.images[0];
    
    let imagePath = null;
    
    if (firstImage.imageDetails && firstImage.imageDetails.path) {
      imagePath = firstImage.imageDetails.path;
    } else if (firstImage.path) {
      imagePath = firstImage.path;
    } else if (firstImage.url) {
      imagePath = firstImage.url;
    } else if (typeof firstImage === 'string') {
      imagePath = firstImage;
    }
    
    if (imagePath) {
      // Handle different URL formats
      if (imagePath.startsWith('http')) {
        return imagePath;
      } else {
        const imageUrl = `${IMAGE_BASE_URL}${imagePath}`;
        return imageUrl;
      }
    }
  }
  
  return null;
};

export const getCategoryImage = (category: Category): string | null => {
  if (category.image) {
    return category.image.startsWith('http') ? category.image : `${IMAGE_BASE_URL}${category.image}`;
  }
  
  if (category.images && Array.isArray(category.images) && category.images.length > 0) {
    const firstImage = category.images[0];
    
    let imagePath = null;
    
    if (firstImage.imageDetails && firstImage.imageDetails.path) {
      imagePath = firstImage.imageDetails.path;
    } else if (firstImage.path) {
      imagePath = firstImage.path;
    } else if (firstImage.url) {
      imagePath = firstImage.url;
    } else if (typeof firstImage === 'string') {
      imagePath = firstImage;
    }
    
    if (imagePath) {
      // Handle different URL formats
      if (imagePath.startsWith('http')) {
        return imagePath;
      } else {
        const imageUrl = `${IMAGE_BASE_URL}${imagePath}`;
        return imageUrl;
      }
    }
  }
  
  return null;
};