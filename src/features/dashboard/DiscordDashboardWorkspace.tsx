"use client";

import { useState } from "react";
import {
  AnnouncementsChannelRail,
  type AnnouncementWithReplies,
} from "./AnnouncementsChannelRail";
import { AnnouncementChannelView } from "./AnnouncementChannelView";
import { DailySchedulePanel } from "./DailySchedulePanel";
import { NextUpHero } from "./NextUpHero";
import { TodoCard } from "@/features/todo/TodoCard";

export function DiscordDashboardWorkspace({
  student,
  events,
  tasks,
  announcements,
  nowIso,
}: {
  student: {
    id: string;
    attendancePct: number;
    points: number;
    fraternity: string;
  };
  events: {
    id: string;
    title: string;
    category: string;
    date: Date;
    startTime: string;
    endTime: string;
    location: string | null;
    courseCode: string | null;
    weightagePct: number | null;
  }[];
  tasks: {
    id: string;
    title: string;
    category: string;
    isMandatory: boolean;
    isGraded: boolean;
    status: string;
    dueDate: Date;
    course: { code: string } | null;
  }[];
  announcements: AnnouncementWithReplies[];
  nowIso: string;
}) {
  const [activeChannel, setActiveChannel] = useState<string | null>(null);

  return (
    <div className="flex flex-col gap-4 lg:flex-row lg:items-start">
      {/* Channels: secondary context, stays out of the way */}
      <div className="order-3 lg:order-1">
      <AnnouncementsChannelRail
        announcements={announcements}
        activeChannel={activeChannel}
        onSelectHome={() => setActiveChannel(null)}
        onSelectChannel={(ch) => setActiveChannel(ch)}
      />
      </div>

      {/* Centre: what is happening and when */}
      <div className="order-1 min-w-0 flex-1 space-y-4 lg:order-2">
        {activeChannel ? (
          <AnnouncementChannelView
            channel={activeChannel}
            studentId={student.id}
            announcements={announcements}
            onBackHome={() => setActiveChannel(null)}
          />
        ) : (
          <>
            <NextUpHero
              events={events}
              nowIso={nowIso}
              attendancePct={student.attendancePct}
              points={student.points}
              fraternity={student.fraternity}
            />
            <DailySchedulePanel events={events} nowIso={nowIso} />
          </>
        )}
      </div>

      {/* Right: what you owe. One list (replaces the duplicate Upcoming Assignments panel) */}
      <div className="order-2 w-full lg:order-3 lg:w-80 lg:shrink-0">
        <TodoCard tasks={tasks} nowIso={nowIso} />
      </div>
    </div>
  );
}
