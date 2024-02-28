import { Box, Button } from '@mui/material';

import './Authentication.styles.scss';
import { useAppDispatch } from 'src/hooks/useReduxHook';
import { setSession } from 'src/store/session';

export default function Authentication() {
  const dispatch = useAppDispatch();

  const handleLogin = () => {
    dispatch(setSession(true));
  };

  return (
    <Box>
      <Button onClick={handleLogin}>
        Login
      </Button>
    </Box>
  );
}
