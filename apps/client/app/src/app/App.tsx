import {
  AppShell,
  Aside,
  Burger,
  Button,
  Card,
  Footer,
  Group,
  Header,
  MediaQuery,
  Navbar,
  Progress,
  SegmentedControl,
  Select,
  Space,
  Stack,
  Text,
  ThemeIcon,
  Title,
  useMantineTheme,
} from '@mantine/core';
import { useState } from 'react';
import { AppWindow } from 'tabler-icons-react';
import io from 'socket.io-client';

import './App.css';

const socket = io('http://localhost:3000', { transports: ['websocket'] });
socket.connect();
socket.on('connect', () => {
  console.log('[connected]');

  socket.send('ping');
});
socket.on('message', msg => {
  console.log('[MESSAGE]', msg);
});

export function App() {
  const theme = useMantineTheme();
  const [opened, setOpened] = useState(false);

  return (
    <AppShell
      styles={{
        main: {
          background: theme.colorScheme === 'dark' ? theme.colors.dark[8] : theme.colors.gray[0],
        },
      }}
      navbarOffsetBreakpoint="sm"
      asideOffsetBreakpoint="sm"
      fixed
      navbar={
        <Navbar p="md" hiddenBreakpoint="sm" hidden={!opened} width={{ sm: 200, lg: 300 }}>
          <Stack spacing={'xs'}>
            <Button sx={{ textAlign: 'left' }}>Programs</Button>
            <Button sx={{ textAlign: 'left' }} variant="default">
              SymbolSets
            </Button>
            <Button sx={{ textAlign: 'left' }} variant="default">
              ReelSets
            </Button>
            <Button sx={{ textAlign: 'left' }} variant="default">
              Effects
            </Button>
          </Stack>
        </Navbar>
      }
      aside={
        <MediaQuery smallerThan="sm" styles={{ display: 'none' }}>
          <Aside p="md" hiddenBreakpoint="sm" width={{ sm: 200, lg: 300 }}>
            <Text>Application sidebar</Text>
          </Aside>
        </MediaQuery>
      }
      footer={
        <Footer height={60} p="md">
          Application footer
        </Footer>
      }
      header={
        <Header height={60} p="md">
          <div style={{ display: 'flex', alignItems: 'center', height: '100%' }}>
            <MediaQuery largerThan="sm" styles={{ display: 'none' }}>
              <Burger
                opened={opened}
                onClick={() => setOpened(o => !o)}
                size="sm"
                color={theme.colors.gray[6]}
                mr="xl"
              />
            </MediaQuery>

            <Title>slotr</Title>
          </div>
        </Header>
      }
    >
      <Stack align="flex-start">
        <Progress style={{ width: '100%' }} size={'sm'} value={50} color="blue" />
        <SegmentedControl size="sm" data={['slotr', 'compiled']} />
        <Space />
      </Stack>
      <Stack>
        <Card>
          <Stack>
            <Title order={3}>[S] Scatter</Title>
            <Select data={['count', 'sequence']} />
            <Select data={['count', 'sequence']} />
            <Select data={['count', 'sequence']} />
          </Stack>
        </Card>
        <Card>
          <Stack>
            <Title order={3}>[H1] High1</Title>
            <Select data={['count', 'sequence']} />
          </Stack>
        </Card>
        <Card>
          <Stack>
            <Title order={3}>[J] Jack</Title>
            <Select data={['count', 'sequence']} />
            <Select data={['count', 'sequence']} />
          </Stack>
        </Card>
      </Stack>
    </AppShell>
  );
}

export default App;
