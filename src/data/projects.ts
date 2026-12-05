import type { Project } from "./types.ts";

export const projects: Project[] = [
  {
    id: "p-portfolio",
    title: "پورتفولیوی شخصی",
    status: "in-progress",
    summary:
      "سایت پورتفولیوی تک‌صفحه‌ای فارسی و RTL با Next.js و خروجی استاتیک؛ در حال توسعه.",
  },
  {
    id: "p-novin",
    title: "نوین؛ باشگاه مشتریان و CRM هوشمند",
    status: "planned",
    // Open Question ticket 07: متن هدف واقعی توسط علی تأیید و جایگزین می‌شود.
    goal: "هدف واقعی این پروژه هنوز توسط علی ثبت نشده است.",
  },
  {
    id: "p-market-assistant",
    title: "دستیار هوشمند تحلیل بازار سرمایه ایران",
    status: "planned",
    goal: "هدف واقعی این پروژه هنوز توسط علی ثبت نشده است.",
  },
];
