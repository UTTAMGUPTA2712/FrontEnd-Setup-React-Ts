import { FC, ReactNode } from 'react';
import { Box, Stack } from '@mui/material';
import { Outlet } from 'react-router-dom';

import './BaseLayout.styles.scss';

interface BaseLayoutProps {
  children?: ReactNode;
}

export const BaseLayout: FC<BaseLayoutProps> = () => (
  <Box id="base-container">
    <Outlet />
  </Box>
);
