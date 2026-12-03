import type { ReactNode } from "react";
import DesktopShell from "@/components/shells/DesktopShell";
import MobileShell from "@/components/shells/MobileShell";
import TabletShell from "@/components/shells/TabletShell";

type DeviceShellProps = Readonly<{
  children: ReactNode;
}>;

export default function DeviceShell({ children }: DeviceShellProps) {
  return (
    <div className="device-shell">
      <MobileShell />
      <TabletShell />
      <DesktopShell />
      <div className="device-shell__page">{children}</div>
    </div>
  );
}
