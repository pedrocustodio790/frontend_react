import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import {
  AppShell,
  Burger,
  Group,
  Title,
  Text,
  NavLink as MantineNavLink,
  Stack,
  Divider,
  ActionIcon,
} from '@mantine/core';
import {
  IconLayoutDashboard,
  IconUsers,
  IconHistory,
  IconHelp,
  IconLogout,
} from '@tabler/icons-react';

function Navbar({ children }) {
  const [opened, setOpened] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('user-data');
    localStorage.removeItem('jwt-token');
    navigate('/login');
  };

  return (
    <AppShell
      header={{ height: 60 }}
      navbar={{
        width: 250,
        breakpoint: 'sm',
        collapsed: { mobile: !opened },
      }}
      padding="md"
    >
      {/* Header */}
      <AppShell.Header>
        <Group h="100%" px="md" justify="space-between">
          <Group>
            <Burger opened={opened} onClick={() => setOpened(!opened)} hiddenFrom="sm" size="sm" />
            <Title order={3} c="pink">🎨 Brincando & Educando</Title>
          </Group>
        </Group>
      </AppShell.Header>

      {/* Sidebar */}
      <AppShell.Navbar p="md">
        <Stack justify="space-between" h="100%">
          <div>
            <MantineNavLink
              label="Dashboard"
              leftSection={<IconLayoutDashboard size={20} />}
              component={NavLink}
              to="/dashboard"
              active
              variant="light"
              mb="xs"
            />
            <MantineNavLink
              label="Pais"
              leftSection={<IconUsers size={20} />}
              component={NavLink}
              to="/pais"
              variant="light"
              mb="xs"
            />
            <MantineNavLink
              label="Histórico"
              leftSection={<IconHistory size={20} />}
              component={NavLink}
              to="/historico"
              variant="light"
              mb="xs"
            />
            <Divider my="sm" />
            <MantineNavLink
              label="Ajuda"
              leftSection={<IconHelp size={20} />}
              component={NavLink}
              to="/ajuda"
              variant="light"
            />
          </div>

          <div>
            <Divider my="sm" />
            <MantineNavLink
              label="Sair"
              leftSection={<IconLogout size={20} />}
              color="red"
              onClick={handleLogout}
              variant="light"
            />
          </div>
        </Stack>
      </AppShell.Navbar>

      {/* Conteúdo */}
      <AppShell.Main>
        {children}
      </AppShell.Main>
    </AppShell>
  );
}

export default Navbar;
