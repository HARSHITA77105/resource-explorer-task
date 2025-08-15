
import * as React from 'react';
import Paper from '@mui/material/Paper';
import InputBase from '@mui/material/InputBase';
import IconButton from '@mui/material/IconButton';
import SearchIcon from '@mui/icons-material/Search';
import { useSelector } from 'react-redux';
import CloseOutlinedIcon from '@mui/icons-material/CloseOutlined';

export default function NavLinkSearchBar(props) {
  const authData = useSelector((state) => state.authSlice.value);
  const [SearchKeyWord, setSearchKeyWord] = React.useState("");

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      // Call the function with the entered data
      props?.handleSearchData(SearchKeyWord);
    }
  };

  return (
    <Paper sx={{ p: '2px 4px', display: 'flex', alignItems: 'right', width: '240px' }}>
      {authData?.open ? (
        <InputBase
          sx={{ ml: 1, flex: 1 }}
          placeholder="Search Navbar..."
          inputProps={{ 'aria-label': 'Search...' }}
          size='small'
          onChange={(e) => setSearchKeyWord(e.target.value)}
          value={SearchKeyWord}
          onKeyDown={handleKeyDown} 
        />
      ) : (
        ''
      )}
      <IconButton type="button" sx={{ p: '10px' }} aria-label="search">
        <SearchIcon onClick={(e) => props?.handleSearchData(SearchKeyWord)} />
      </IconButton>

      {SearchKeyWord && authData?.open ? (
        <IconButton type="button" sx={{ p: '10px' }} aria-label="search">
          <CloseOutlinedIcon onClick={(e) => { setSearchKeyWord(""); props?.handleSearchData(''); }} />
        </IconButton>
      ) : (
        ''
      )}
    </Paper>
  );
}
