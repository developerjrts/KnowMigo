"use client";

import { Card, Tab, Tabs } from "@mui/material";

import type { ExchangeRequestType } from "@/types/exchangeRequest.type";

interface RequestsTabsProps {
  value: ExchangeRequestType;
  onChange: (value: ExchangeRequestType) => void;
}

const RequestsTabs = ({ value, onChange }: RequestsTabsProps) => {
  return (
    <Card
      elevation={0}
      sx={{
        border: "1px solid",
        borderColor: "divider",
        borderRadius: 3,
        bgcolor: "background.paper",
      }}
    >
      <Tabs
        value={value}
        onChange={(_, newValue: ExchangeRequestType) => onChange(newValue)}
        variant="fullWidth"
        sx={{
          minHeight: 58,
          "& .MuiTab-root": {
            minHeight: 58,
            textTransform: "none",
            fontSize: 14,
            fontWeight: 700,
          },
          "& .MuiTabs-indicator": {
            height: 3,
            borderRadius: "3px 3px 0 0",
          },
        }}
      >
        <Tab label="Incoming Requests" value="incoming" />
        <Tab label="Outgoing Requests" value="outgoing" />
      </Tabs>
    </Card>
  );
};

export default RequestsTabs;
