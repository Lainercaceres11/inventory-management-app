import Header from "@/components/header";
import { Sidebar } from "@/components/sidebar";
import { AccountSettings } from "@stackframe/stack";

export default async function SettingPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar currentPath="/settings" />

      <main className="ml-64 p-8">
        <Header
          title="Settings"
          description="Manage your account settings and preferences."
        />
        <div className="max-w-6xl">
          <div className=" bg-gray-800 rounded-lg border border-gray-200 p-6">
            <AccountSettings fullPage />
          </div>
        </div>
      </main>
    </div>
  );
}
