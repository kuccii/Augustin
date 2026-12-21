import { BarChart3, ClipboardCheck, Compass, Landmark, Microscope, Users } from "lucide-react";

// One icon per area of work, keyed by workstream slug (plus "training").
export const STREAM_ICONS = {
  policy: Landmark,
  strategy: Compass,
  audits: ClipboardCheck,
  evaluation: BarChart3,
  research: Microscope,
  training: Users,
};
