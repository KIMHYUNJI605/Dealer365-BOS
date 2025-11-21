import React from "react";
import { Bell } from "lucide-react";

// Replaced problematic Framer Motion component with a safe standard component
// to prevent application crash (84 errors).
const BellRingIcon = (props: any) => {
  return <Bell {...props} />;
};

export { BellRingIcon };
