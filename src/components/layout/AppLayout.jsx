
import { Outlet } from "react-router-dom";
import { AppShell } from "@mantine/core";
import Header from "../shared/Header";

function AppLayout() {
  return (
    <AppShell
      header={{ height: 64 }}
      padding={0}
    >
      {/* Our .site-header already has its own background, blur and border. */}
      <AppShell.Header withBorder={false} bg="transparent">
        <Header />
      </AppShell.Header>

      <AppShell.Main>
        <Outlet />
      </AppShell.Main>
    </AppShell>
  );
}

export default AppLayout;
