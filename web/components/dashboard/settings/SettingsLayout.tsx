"use client";

import { useState } from "react";
import { Box } from "@mui/material";

import SettingsSidebar, { SettingsSection } from "./SettingsSidebar";

import AccountSettings from "./AccountSettings";
import PrivacySettings from "./PrivacySettings";
import NotificationSettings from "./NotificationSettings";
import AppearanceSettings from "./AppearanceSettings";
import SecuritySettings from "./SecuritySettings";

const SettingsLayout = () => {
  const [activeSection, setActiveSection] =
    useState<SettingsSection>("account");

  const renderActiveSection = () => {
    switch (activeSection) {
      case "account":
        return <AccountSettings />;

      case "privacy":
        return <PrivacySettings />;

      case "notifications":
        return <NotificationSettings />;

      case "appearance":
        return <AppearanceSettings />;

      case "security":
        return <SecuritySettings />;

      default:
        return <AccountSettings />;
    }
  };

  return (
    <Box className="flex flex-col gap-5 lg:flex-row lg:items-start">
      <SettingsSidebar
        activeSection={activeSection}
        onSectionChange={setActiveSection}
      />

      <Box className="min-w-0 flex-1 rounded-xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-gray-900 sm:p-6">
        {renderActiveSection()}
      </Box>
    </Box>
  );
};

export default SettingsLayout;
