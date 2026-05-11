"use client";
import { useState } from "react";
import { useUser } from "@clerk/nextjs";

export default function SettingsPage() {
  const { user } = useUser();
  const [weeklyGoal, setWeeklyGoal] = useState(5);

  return (
    <div className="p-6 max-w-2xl">
      <h1 className="font-serif-display text-2xl mb-6">Settings</h1>
      <div className="space-y-6">
        <div className="bg-white rounded-lg border border-gray-100 p-4 space-y-3">
          <h2 className="text-sm font-medium">Job Search Preferences</h2>
          <div><label className="text-xs text-gray-500">Weekly Application Goal</label>
            <input type="number" value={weeklyGoal} onChange={e => setWeeklyGoal(Number(e.target.value))}
              className="w-full px-3 py-2 border border-gray-200 rounded text-sm mt-1" /></div>
          <div><label className="text-xs text-gray-500">Target Roles (comma separated)</label>
            <input placeholder="e.g. Software Engineer, SRE, ML Engineer"
              className="w-full px-3 py-2 border border-gray-200 rounded text-sm mt-1" /></div>
          <div><label className="text-xs text-gray-500">Preferred Locations</label>
            <input placeholder="e.g. Remote, San Francisco, New York"
              className="w-full px-3 py-2 border border-gray-200 rounded text-sm mt-1" /></div>
        </div>
        <div className="bg-white rounded-lg border border-gray-100 p-4 space-y-3">
          <h2 className="text-sm font-medium">Profile</h2>
          <p className="text-xs text-gray-500">Signed in as {user?.emailAddresses?.[0]?.emailAddress}</p>
        </div>
      </div>
    </div>
  );
}
