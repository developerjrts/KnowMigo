"use client";

import { useMemo } from "react";

import {
  Box,
  TextField,
  Typography,
  MenuItem,
  InputAdornment,
} from "@mui/material";

import LocationOnOutlined from "@mui/icons-material/LocationOnOutlined";
import PublicOutlined from "@mui/icons-material/PublicOutlined";
import MapOutlined from "@mui/icons-material/MapOutlined";

import { Country, State } from "country-state-city";

export interface LocationData {
  country: string;
  state: string;
  city: string;
}

interface LocationSectionProps {
  values: LocationData;
  onChange: (field: keyof LocationData, value: string) => void;
  errors?: Partial<Record<keyof LocationData, string>>;
}

const LocationSection = ({
  values,
  onChange,
  errors = {},
}: LocationSectionProps) => {
  const countries = useMemo(() => Country.getAllCountries(), []);

  const selectedCountry = countries.find(
    (country) => country.isoCode === values.country,
  );

  const states = useMemo(() => {
    if (!values.country) return [];

    return State.getStatesOfCountry(values.country);
  }, [values.country]);

  const handleCountryChange = (value: string) => {
    onChange("country", value);
    onChange("state", "");
    onChange("city", "");
  };

  const handleStateChange = (value: string) => {
    onChange("state", value);
    onChange("city", "");
  };

  return (
    <Box className="w-full space-y-5">
      <Box className="space-y-1">
        <Box className="flex items-center gap-2">
          <LocationOnOutlined color="primary" />

          <Typography
            variant="h6"
            sx={{
              fontWeight: 700,
            }}
          >
            Location
          </Typography>
        </Box>

        <Typography variant="body2" color="text.secondary">
          Let learners know where you're based.
        </Typography>
      </Box>

      <Box className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {/* Country */}
        <TextField
          select
          fullWidth
          label="Country"
          value={values.country}
          onChange={(event) => handleCountryChange(event.target.value)}
          error={!!errors.country}
          helperText={errors.country}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <PublicOutlined color="action" />
                </InputAdornment>
              ),
            },
          }}
        >
          {countries.map((country) => (
            <MenuItem key={country.isoCode} value={country.isoCode}>
              {country.name}
            </MenuItem>
          ))}
        </TextField>

        {/* State */}
        <TextField
          select
          fullWidth
          label="State / Province"
          value={values.state}
          onChange={(event) => handleStateChange(event.target.value)}
          disabled={!values.country || states.length === 0}
          error={!!errors.state}
          helperText={errors.state}
          slotProps={{
            input: {
              startAdornment: (
                <InputAdornment position="start">
                  <MapOutlined color="action" />
                </InputAdornment>
              ),
            },
          }}
        >
          {states.map((state) => (
            <MenuItem key={state.isoCode} value={state.isoCode}>
              {state.name}
            </MenuItem>
          ))}
        </TextField>

        {/* City */}
        <Box className="sm:col-span-2">
          <TextField
            fullWidth
            label="City"
            placeholder="Enter your city"
            value={values.city}
            onChange={(event) => onChange("city", event.target.value)}
            disabled={!values.country}
            error={!!errors.city}
            helperText={errors.city}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <LocationOnOutlined color="action" />
                  </InputAdornment>
                ),
              },
            }}
          />
        </Box>
      </Box>
    </Box>
  );
};

export default LocationSection;
