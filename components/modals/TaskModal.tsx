"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { useState } from "react";

export default function TaskModal({
  open,
  onClose,
  date,
}: {
  open: boolean;
  onClose: () => void;
  date: string;
}) {
  const [hours, setHours] = useState(1);

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="max-w-lg">
        <DialogHeader>
          <DialogTitle>Add New Entry</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Project Name" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="project-1">Project Name</SelectItem>
            </SelectContent>
          </Select>

          <Select>
            <SelectTrigger>
              <SelectValue placeholder="Type of Work" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="bug">Bug fixes</SelectItem>
              <SelectItem value="dev">Development</SelectItem>
            </SelectContent>
          </Select>

          <Textarea placeholder="Write text here..." />

          {/* Hours */}
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => setHours(Math.max(1, hours - 1))}
            >
              -
            </Button>
            <Input className="w-16 text-center" value={hours} readOnly />
            <Button
              variant="outline"
              size="icon"
              onClick={() => setHours(hours + 1)}
            >
              +
            </Button>
          </div>
        </div>

        <div className="flex justify-end gap-2 mt-6">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button>Add entry</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
