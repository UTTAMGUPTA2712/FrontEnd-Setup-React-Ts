import { Box, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
  const navigate = useNavigate();
  return (

    <Box>
      <Button onClick={() => navigate('/login')}>login</Button>
      HomePage
    </Box>
  );
};

export default HomePage;
