'use client';
import React, { useEffect, useState, ChangeEvent } from 'react';
import {
  Box,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
  TextField,
  MenuItem,
  Pagination,
  CircularProgress,
} from '@mui/material';
import { useRouter } from 'next/navigation';
import { useSelector, useDispatch } from 'react-redux';
import { fetchProducts } from '@/app/redux/features/productSlice';
import { addToCart } from '@/app/redux/features/cartSlice';
import toast from 'react-hot-toast';
import { RootState, AppDispatch } from '@/app/redux/features/store';
import { Product } from '@/app/Type/Type';
import { getProductImage } from '@/app/utils/imageUtils';
import CategoriesList from '../categories/page';

const CategoriesPage: React.FC = () => {
  const router = useRouter();
  const dispatch = useDispatch<AppDispatch>();
  const { list: products, loading } = useSelector((state: RootState) => state.products);
  const cartItems = useSelector((state: RootState) => state.cart.items);

  const [selectedCategory, setSelectedCategory] = useState<number | null>(null);
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [sortOrder, setSortOrder] = useState<string>('');
  const [page, setPage] = useState<number>(1);
  const itemsPerPage = 8;

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  // FILTERING + SORTING
  const filteredProducts = (products || [])
    .filter((p: Product) =>
      (!selectedCategory || p.categoryId === selectedCategory) &&
      (p.name || '').toLowerCase().includes(searchTerm.toLowerCase())
    )
    .sort((a: Product, b: Product) =>
      sortOrder === 'lowToHigh'
        ? a.price - b.price
        : sortOrder === 'highToLow'
          ? b.price - a.price
          : 0
    );

  // PAGINATION
  const startIndex = (page - 1) * itemsPerPage;
  const paginatedProducts = filteredProducts?.slice(startIndex, startIndex + itemsPerPage);
  const pageCount = Math.max(1, Math.ceil((filteredProducts?.length || 0) / itemsPerPage));

  // ADD TO CART
  const handleAddToCart = (product: Product) => {
    const exists = cartItems.some((item: Product) => item.id === product.id);
    if (exists) {
      toast.error('Product is already in cart — visit checkout to increase quantity');
      return;
    }

    const payload = {
      ...product,
      quantity: 1,
      tags: Array.isArray(product.tags) ? product.tags : ['default'],
      images: product.images?.map(img => img.imageDetails?.path) || [],
    };

    dispatch(addToCart(payload));
  };

  const handleBuyNow = (product: Product) => {
    localStorage.setItem('buyNowProduct', JSON.stringify(product));
    router.push('/buyNow');
  };

  const handleProductClick = (id: string | number) => {
    router.push(`/productDetail?id=${id}`);
  };

  return (
    <Box sx={{ p: 3 }}>

      {/* GET CATEGORY CLICK EVENT */}
      <CategoriesList onSelectCategory={(id) => {
        setSelectedCategory(id);
        setPage(1); // reset pagination
      }} />

      <Typography variant="h4" sx={{ mb: 2, fontWeight: 'bold' }}>
        All Products
      </Typography>

      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5 }}>
          <CircularProgress />
        </Box>
      ) : (
        <>
          {/* SEARCH + SORT */}
          <Box
            sx={{
              display: 'flex',
              gap: 2,
              mb: 3,
              p: 1,
              flexWrap: 'wrap',
              justifyContent: 'flex-end',
            }}
          >
            <TextField
              label="Search by name"
              variant="outlined"
              size="small"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <TextField
              sx={{ width: '150px' }}
              select
              label="Sort by price"
              variant="outlined"
              size="small"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
            >
              <MenuItem value="">None</MenuItem>
              <MenuItem value="lowToHigh">Low to High</MenuItem>
              <MenuItem value="highToLow">High to Low</MenuItem>
            </TextField>
          </Box>

          {/* PRODUCT GRID */}
          <Grid container spacing={2}>
            {paginatedProducts.length === 0 ? (
              <Box
                sx={{
                  textAlign: "center",
                  width: "100%",
                  py: 5,
                  fontSize: "20px",
                  color: "gray",
                  fontWeight: "bold",
                }}
              >
                No Record Found
              </Box>
            ) : (
              <Grid container spacing={2}>
                {paginatedProducts.map((product: Product) => (
                  <Grid item xs={12} sm={6} md={3} key={product.id}>
                    <Card
                      sx={{
                        height: 300,
                        width: 314,
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        cursor: "pointer",
                        ":hover": { boxShadow: 6 },
                      }}
                      onClick={() => handleProductClick(product.id)}
                    >
                      <CardMedia
                        component="img"
                        image={getProductImage(product)}
                        alt={product.name}
                        sx={{
                          height: 170,
                          width: 220,
                          objectFit: "cover",
                          borderBottom: "1px solid #eee",
                        }}
                      />

                      <CardContent
                        sx={{
                          flexGrow: 1,
                          display: "flex",
                          flexDirection: "column",
                          justifyContent: "space-between",
                        }}
                      >
                        <div>
                          <Typography variant="h6" noWrap>
                            {product.name}
                          </Typography>
                          <Typography color="text.secondary">${product.price}</Typography>
                        </div>

                        <div>
                          <Button
                            variant="contained"
                            size="small"
                            sx={{ mt: 1 }}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleAddToCart(product);
                            }}
                          >
                            Add +
                          </Button>
                          <Button
                            variant="contained"
                            size="small"
                            sx={{ mt: 1, ml: 1 }}
                            onClick={(e) => {
                              e.stopPropagation();
                              handleBuyNow(product);
                            }}
                          >
                            Buy ⚡
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            )}
          </Grid>

          {/* PAGINATION */}
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
            <Pagination
              count={pageCount}
              page={page}
              onChange={(e, val) => setPage(val)}
              color="primary"
            />
          </Box>
        </>
      )}
    </Box>
  );
};

export default CategoriesPage;
