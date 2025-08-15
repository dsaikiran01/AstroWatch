import { CircularProgress, Box } from '@mui/material';

export default function Loading() {
  return (
    <Box
      display="flex"
      justifyContent="center"
      alignItems="center"
      height="100vh" // Full page height
    >
      <CircularProgress size={60} thickness={4} />
    </Box>
  );
}
