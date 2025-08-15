import React, { useEffect, useState } from 'react'
import { Autocomplete, Box, Button, Grid, Paper, TablePagination, TextField, Typography } from '@mui/material';
import nodatachecklistbg from '../Images/nodatachecklistbg.png';
import nodatachecklistImage from '../Images/nodatachecklist.png'
import TitleHeading from '../common_components/heading/TitleHeading';
import { Add, FilterAlt } from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';
import SnackBarAlert from '../common_components/popups/SnackBarAlert';
import axios from 'axios';
import { setSnackBarData } from '../redux/SnackBarSlice';
import { useDispatch } from 'react-redux';
import CommonCard from './CommonCard';
import GenericAutocomplete from '../common_components/input_fields/GenericAutocomplete';
import { SearchComponent } from '../common_components/input_fields/SearchComponent';
import CommonSkeleton from '../common_components/popups/CommonSkeletonLoader';

const ProductsList = () => {

  const [loading, setLoading] = useState(false)
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const [bookList, setBookList] = useState([])
  const [searchName, setSearchName] = useState("")
  const [categoryList, setCategoryList] = useState([])
  const [selectedCategory, setSelectedCategory] = useState({})
  const [singleProduct, setSingleProduct] = useState({})
  const [wishlist, setWishlist] = useState([]);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);
  const [page, setPage] = React.useState(1);
  const [totalRecord, setTotalRecord] = useState(0);

  const [uploadInProgress, setUploadInProgress] = useState(false);


  // const fetchBooks = async()=>{
  //   const res = await axios.get('https://gutendex.com/books')
  //   if(res?.status === 200){
  //     setBookList(res?.data)
  //   }
  //   else{
  //     dispatch
  //   }

  // }


  const handleChangePage = (event, newPage) => {
    setPage(newPage + 1);
  };


  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(+event.target.value);
  };








  const fetchBooks = async ({ term = "", category = null,
  } = {}) => {
    try {
      setLoading(true);

      let url = "https://api.escuelajs.co/api/v1/products/?";

      // Search term
      if (term.trim()) {
        url += `title=${encodeURIComponent(term.trim())}&`;
      }

      // Category filter
      if (category?.id) {
        url += `categoryId=${category.id}&`;
      }



      // Optional: price range (example, you can extend)
      // url += `price_min=900&price_max=1000&`;  

      // Pagination
      // url += `offset=${(page - 1) * limit}&limit=${limit}`;

      url += `offset=${page}&limit=${rowsPerPage}`;


      const res = await axios.get(url);
      if (res?.status === 200) {
        setBookList(res?.data || []);
        setTotalRecord(res?.data?.length)
      }
    } catch (error) {
      console.log(error);
      dispatch(
        setSnackBarData({
          open: true,
          msg: error.message || "An error occurred while fetching books",
          severity: "error",
        })
      );
    } finally {
      setLoading(false);
      setUploadInProgress(false);
    }
  };

  const viewProduct = async (id) => {
    const res = await axios.get(`https://api.escuelajs.co/api/v1/products/${id}`)
    setSingleProduct(res?.data)


  }



  const categoryListing = async () => {
    const res = await axios.get('https://api.escuelajs.co/api/v1/categories')
    setCategoryList(res?.data)
  }


  const handleWishList = (product) => {
    setWishlist((prev) => {
      let updatedWishlist;
      const exists = prev.find((item) => item.id === product.id);

      if (exists) {
        updatedWishlist = prev.filter((item) => item.id !== product.id);
      } else {
        updatedWishlist = [...prev, product];
      }

    
      localStorage.setItem("wishlist", JSON.stringify(updatedWishlist));

      return updatedWishlist;
    });
  };








  useEffect(() => {
    // Runs on mount
    fetchBooks("");
    categoryListing()
  }, []); // only once

  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      fetchBooks({ term: searchName, category: selectedCategory });
    }, 500);

    return () => clearTimeout(delayDebounce);
  }, [searchName, selectedCategory,page,rowsPerPage]);



  console.log(selectedCategory, "bookListttttttttt")




  return (
    <>
      <SnackBarAlert />
      <Grid container rowSpacing={2} sx={{mt:1}}>
        <Grid item xs={3} md={3} lg={3} style={{ backgroundColor: "",display:"flex",justifyContent:"flex-start",marginLeft:35 }}>
          <SearchComponent
          styles={{width:"10vw"}}
            searchName={searchName}
            setSearchName={setSearchName}

            placeholder="Search" />
        </Grid>
        <Grid item lg={5.5} sx={{backgroundColor:""}}/>
        <Grid item xs={3} md={3} lg={3} style={{ backgroundColor: "",display:"flex",justifyContent:"flex-end", }}>
          <GenericAutocomplete options={categoryList} getOptionLabel={(option) => option?.name || ""}
            placeholder="Select Catgeory"
            style={{width:"20vw"}}
            onChange={(value) => {

              console.log("Selected category:", value);
              setSelectedCategory(value)


            }}
          />
        </Grid>

        <Grid item xs={12}>
          <Box>
            <CommonCard data={bookList} viewProduct={viewProduct} singleProduct={singleProduct} wishlist={wishlist}
              handleWishList={handleWishList} page={page} rowsPerPage={rowsPerPage}     handleChangePage={handleChangePage}
                            handleChangeRowsPerPage={handleChangeRowsPerPage} totalRecord={totalRecord}/>
          </Box>

        </Grid>

      </Grid>






     {loading && <CommonSkeleton height={400} columnCount={4} />}


    </>
  )
}

export default ProductsList