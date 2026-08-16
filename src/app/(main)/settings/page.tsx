"use client";

import { useState } from "react";
import {
  User,
  Bell,
  Palette,
  Shield,
  Download,
  Trash2,
  CreditCard,
  Key,
  Moon,
  Sun,
  Monitor,
} from "lucide-react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useAppStore } from "@/store";

export default function SettingsPage() {
  const { user, theme, setTheme } = useAppStore();
  const [activeTab, setActiveTab] = useState("profile");

  const tabs = [
    { id: "profile", label: "Profile", icon: User },
    { id: "appearance", label: "Appearance", icon: Palette },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "security", label: "Security", icon: Shield },
    { id: "billing", label: "Billing", icon: CreditCard },
    { id: "data", label: "Data & Export", icon: Download },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          Settings
        </h2>
        <p className="text-gray-500 dark:text-gray-400">
          Manage your account and preferences
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar */}
        <Card className="lg:col-span-1">
          <CardContent className="p-4">
            <nav className="space-y-1">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                      activeTab === tab.id
                        ? "bg-violet-50 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400"
                        : "text-gray-600 hover:bg-gray-50 dark:text-gray-400 dark:hover:bg-gray-800"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    {tab.label}
                  </button>
                );
              })}
            </nav>
          </CardContent>
        </Card>

        {/* Content */}
        <div className="lg:col-span-3">
          {activeTab === "profile" && (
            <Card>
              <CardHeader>
                <CardTitle>Profile Settings</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-6">
                  <div className="h-20 w-20 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 flex items-center justify-center text-white text-2xl font-bold">
                    {user?.full_name?.charAt(0) || "U"}
                  </div>
                  <div>
                    <Button variant="outline" size="sm">
                      Change Avatar
                    </Button>
                    <p className="text-xs text-gray-500 mt-2">
                      JPG, PNG or GIF. Max size 2MB.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Full Name</label>
                    <Input
                      defaultValue={user?.full_name || ""}
                      placeholder="Enter your name"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Email</label>
                    <Input
                      defaultValue={user?.email || ""}
                      placeholder="Enter your email"
                      type="email"
                    />
                  </div>
                </div>

                <Button>Save Changes</Button>
              </CardContent>
            </Card>
          )}

          {activeTab === "appearance" && (
            <Card>
              <CardHeader>
                <CardTitle>Appearance</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <h3 className="text-sm font-medium mb-3">Theme</h3>
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { value: "light", label: "Light", icon: Sun },
                      { value: "dark", label: "Dark", icon: Moon },
                      { value: "system", label: "System", icon: Monitor },
                    ].map((option) => {
                      const Icon = option.icon;
                      return (
                        <button
                          key={option.value}
                          onClick={() =>
                            setTheme(option.value as "light" | "dark" | "system")
                          }
                          className={`flex flex-col items-center gap-2 p-4 rounded-xl border-2 transition-colors ${
                            theme === option.value
                              ? "border-violet-500 bg-violet-50 dark:bg-violet-900/30"
                              : "border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600"
                          }`}
                        >
                          <Icon className="h-6 w-6" />
                          <span className="text-sm font-medium">{option.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === "billing" && (
            <Card>
              <CardHeader>
                <CardTitle>Billing</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="p-6 rounded-2xl bg-gradient-to-br from-violet-500 to-purple-600 text-white">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-violet-100">Current Plan</p>
                      <h3 className="text-2xl font-bold capitalize">
                        {user?.plan || "Free"} Plan
                      </h3>
                    </div>
                    <CreditCard className="h-10 w-10 text-violet-200" />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card className="border-2">
                    <CardContent className="p-6">
                      <h4 className="font-semibold mb-2">Free Plan</h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                        100 memories, basic features
                      </p>
                      <Button variant="outline" className="w-full" disabled>
                        Current Plan
                      </Button>
                    </CardContent>
                  </Card>

                  <Card className="border-2 border-violet-500">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-semibold">Premium Plan</h4>
                        <Badge className="bg-violet-500">Popular</Badge>
                      </div>
                      <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                        Unlimited memories, AI chat, all features
                      </p>
                      <Button className="w-full">
                        Upgrade to Premium
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          )}

          {activeTab === "data" && (
            <Card>
              <CardHeader>
                <CardTitle>Data & Export</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50">
                    <div>
                      <h4 className="font-medium">Export All Data</h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Download all your memories as JSON
                      </p>
                    </div>
                    <Button variant="outline">
                      <Download className="h-4 w-4 mr-2" />
                      Export
                    </Button>
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50">
                    <div>
                      <h4 className="font-medium">Import from Notion</h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Import your notes from Notion
                      </p>
                    </div>
                    <Button variant="outline">Import</Button>
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-xl bg-gray-50 dark:bg-gray-800/50">
                    <div>
                      <h4 className="font-medium">Import from Google Keep</h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Import your notes from Google Keep
                      </p>
                    </div>
                    <Button variant="outline">Import</Button>
                  </div>

                  <div className="flex items-center justify-between p-4 rounded-xl bg-red-50 dark:bg-red-900/20">
                    <div>
                      <h4 className="font-medium text-red-600 dark:text-red-400">
                        Delete Account
                      </h4>
                      <p className="text-sm text-red-500 dark:text-red-400">
                        Permanently delete your account and all data
                      </p>
                    </div>
                    <Button variant="destructive">
                      <Trash2 className="h-4 w-4 mr-2" />
                      Delete
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
