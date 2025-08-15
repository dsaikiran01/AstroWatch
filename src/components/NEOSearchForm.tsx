"use client";

import { useState } from "react";
import { 
  Box, 
  Button, 
  Container, 
  Typography, 
  Stack,
  Alert 
} from "@mui/material";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { AdapterDateFns } from "@mui/x-date-pickers/AdapterDateFns";
import { format, addDays } from "date-fns";

interface NEOSearchFormProps {
  onSearch: (startDate: string, endDate: string) => void;
  loading: boolean;
}

export default function NEOSearchForm({ onSearch, loading }: NEOSearchFormProps) {
  const [startDate, setStartDate] = useState<Date | null>(new Date());
  const [endDate, setEndDate] = useState<Date | null>(addDays(new Date(), 7));
  const [error, setError] = useState<string | null>(null);

  const handleSearch = () => {
    if (!startDate || !endDate) {
      setError("Please select both start and end dates");
      return;
    }

    if (startDate > endDate) {
      setError("Start date must be before end date");
      return;
    }

    setError(null);
    onSearch(
      format(startDate, "yyyy-MM-dd"),
      format(endDate, "yyyy-MM-dd")
    );
  };

  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Stack spacing={3}>
        <Typography variant="h5" component="h2">
          Search Near-Earth Objects
        </Typography>
        
        {error && <Alert severity="error">{error}</Alert>}
        
        <Box component="form" noValidate>
          <Stack direction={{ xs: "column", md: "row" }} spacing={2} alignItems="center">
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DatePicker
                label="Start Date"
                value={startDate}
                onChange={(newValue) => setStartDate(newValue)}
                slotProps={{
                  textField: {
                    fullWidth: true,
                    size: "small"
                  }
                }}
              />
              
              <DatePicker
                label="End Date"
                value={endDate}
                onChange={(newValue) => setEndDate(newValue)}
                slotProps={{
                  textField: {
                    fullWidth: true,
                    size: "small"
                  }
                }}
              />
            </LocalizationProvider>
            
            <Button
              variant="contained"
              onClick={handleSearch}
              disabled={loading || !startDate || !endDate}
              sx={{ minWidth: 120 }}
            >
              {loading ? "Searching..." : "Search"}
            </Button>
          </Stack>
        </Box>
      </Stack>
    </Container>
  );
}
