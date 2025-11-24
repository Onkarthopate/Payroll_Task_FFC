"use client";

import React, { useEffect, useState } from "react";
import {
  Box,
  Card,
  CardMedia,
  CardContent,
  Typography,
  Grid,
  CircularProgress,
  TextField,
  Pagination,
} from "@mui/material";

import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../redux/features/store";
import { fetchCategories } from "../redux/features/categorySlice";
import { getCategoryImage } from "../utils/imageUtils";

const CategoriesList = ({ onSelectCategory }) => {
  const dispatch = useDispatch<AppDispatch>();

  const { list: categories, loading } = useSelector(
    (state: RootState) => state.category
  );

  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const limit = 6;

  useEffect(() => {
    dispatch(fetchCategories());
  }, [dispatch]);

  // Search + Pagination
  const filtered = categories.filter((c) =>
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  const pageCount = Math.ceil(filtered.length / limit);
  const paginated = filtered.slice((page - 1) * limit, page * limit);

  const handleCategoryClick = (id: number) => {
    onSelectCategory(id); // send category ID to parent
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" sx={{ mb: 2, fontWeight: "bold" }}>
        All Categories
      </Typography>

      {loading ? (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
          <CircularProgress />
        </Box>
      ) : (
        <>
          <Box
            sx={{
              display: "flex",
              gap: 2,
              mb: 3,
              p: 1,
              flexWrap: "wrap",
              justifyContent: "flex-end",
            }}
          >
            <TextField
              label="Search category"
              size="small"
              variant="outlined"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setPage(1);
              }}
            />
          </Box>

          <Grid container spacing={2}>
            {paginated.map((category) => (
              <Grid item xs={12} sm={6} md={3} key={category.id}>
                <Card
                  sx={{
                    height: 260,
                    width: 280,
                    cursor: "pointer",
                    ":hover": { boxShadow: 6 },
                  }}
                  onClick={() => handleCategoryClick(category.id)}
                >
                  <CardMedia
                    component="img"
                    image={getCategoryImage(category)}
                    alt={category.name}
                    sx={{
                      height: 150,
                      width: "100%",
                      objectFit: "cover",
                      borderBottom: "1px solid #eee",
                    }}
                  />

                  <CardContent
                    sx={{
                      textAlign: "center",
                    }}
                  >
                    <Typography variant="h5" noWrap>
                      {category.name}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>

          <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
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

export default CategoriesList;
