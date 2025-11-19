import { UserButton } from "@stackframe/stack";
import { BarChart3, Package, Plus, Settings } from "lucide-react";
import Link from "next/link";

type SidebarProps = {
  currentPath?: string;
};

const navigation = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: BarChart3,
  },
  {
    name: "Inventory",
    href: "/inventory",
    icon: Package,
  },
  {
    name: "Add product",
    href: "/add-product",
    icon: Plus,
  },
  {
    name: "Settings",
    href: "/settings",
    icon: Settings,
  },
];

export const Sidebar = ({ currentPath = "/dashboard" }: SidebarProps) => {
  return (
    <div className="fixed top-0 left-0 bg-gray-900 text-white w-64 min-h-screen p-6 z-10">
      <div className="mb-8">
        <div className="flex items-center justify-center space-x-2 mb-4">
          <BarChart3 className="h-7 w-7" />
          <span className="text-lg font-semibold">Inventory app</span>
        </div>
      </div>

      <nav className="space-y-1">
        <div className="text-sm font-semibold text-gray-400 uppercase">
          Inventory
        </div>

        {navigation.map((item, index) => {
          const Icon = item.icon;
          const isActive = currentPath === item.href;
          return (
            <Link
              key={index}
              href={item.href}
              className={`flex items-center space-x-3 py-2 px-3 rounded-md ${
                isActive
                  ? "bg-purple-100 text-gray-800"
                  : "hover: bg-gray-800 text-gray-300"
              }`}
            >
              <Icon className="h-5 w-5 mr-2" />
              {item.name}
            </Link>
          );
        })}
      </nav>

      <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-gray-300 ">
        <div className="flex justify-between items-center">
          <UserButton showUserInfo />
        </div>
      </div>
    </div>
  );
};
