import Filters from "@/components/dashboard/Filters";
import TimesheetTable from "@/components/dashboard/TimesheetTable";
import WeeklyTimesheet from "@/components/weekly/WeeklyTimesheet";

export default function DashboardPage() {
  return (
    <div className="p-6 max-w-7xl mx-auto">
      <div className="bg-white rounded-lg shadow p-6">
        <h1 className="text-xl font-semibold mb-4">Your Timesheets</h1>

        <Filters />

        <div className="mt-6">
          <TimesheetTable />
        </div>

        {/* Pagination placeholder */}
        <div className="mt-6 flex justify-between items-center text-sm text-gray-500">
          <span>5 per page</span>
          <span>Previous 1 2 3 ... Next</span>
        </div>
      </div>

      <WeeklyTimesheet />

      <footer className="text-center text-sm text-gray-400 mt-10">
        © 2024 tentwenty. All rights reserved.
      </footer>
    </div>
  );
}
