
import { Outlet } from "react-router-dom";
import { AppShell } from "@mantine/core";
import Header from "../shared/Header";

function AppLayout() {
  return (
    <AppShell
      header={{ height: 64 }}
      padding={0}
    >
      <AppShell.Header>
        <Header />
      </AppShell.Header>

      <AppShell.Main>
        <Outlet />
      </AppShell.Main>
    </AppShell>
  );
}

export default AppLayout;
