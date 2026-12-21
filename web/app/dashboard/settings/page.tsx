import SettingsHeader from "@/components/dashboard/settings/SettingsHeader";
import SettingsLayout from "@/components/dashboard/settings/SettingsLayout";

const SettingsPage = () => {
  return (
    <div className="w-full space-y-6">
      <SettingsHeader />
      <SettingsLayout />
    </div>
  );
};

export default SettingsPage;
