import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import StatusBadge from "./StatusBadge";
import { Timesheet } from "@/types/timesheet";

const mockTimesheets: Timesheet[] = [
  {
    id: 1,
    week: 1,
    dateRange: "1 - 5 January, 2024",
    hours: 40,
    status: "completed",
  },
  {
    id: 2,
    week: 2,
    dateRange: "8 - 12 January, 2024",
    hours: 40,
    status: "completed",
  },
  {
    id: 3,
    week: 3,
    dateRange: "15 - 19 January, 2024",
    hours: 32,
    status: "incomplete",
  },
  {
    id: 4,
    week: 4,
    dateRange: "22 - 26 January, 2024",
    hours: 40,
    status: "completed",
  },
  {
    id: 5,
    week: 5,
    dateRange: "28 January - 1 February, 2024",
    hours: 0,
    status: "missing",
  },
];

export default function TimesheetTable() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead>Week #</TableHead>
          <TableHead>Date</TableHead>
          <TableHead>Status</TableHead>
          <TableHead className="text-right">Actions</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {mockTimesheets.map((item) => (
          <TableRow key={item.id}>
            <TableCell>{item.week}</TableCell>
            <TableCell>{item.dateRange}</TableCell>
            <TableCell>
              <StatusBadge status={item.status} />
            </TableCell>
            <TableCell className="text-right text-blue-600 cursor-pointer">
              {item.status === "missing"
                ? "Create"
                : item.status === "incomplete"
                  ? "Update"
                  : "View"}
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
