import { Accordion, AppShell, Aside, Burger, Button, Footer, Header, MediaQuery, Navbar, Stack, Text, Title, useMantineTheme } from '@mantine/core';
import { useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import io from 'socket.io-client';
import './App.css';
import { NavigationBar } from './components/NavigationBar';
import { Code } from './pages/Code';
import { Home } from './pages/Home';
import { Symbols } from './pages/Symbols';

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
    <BrowserRouter>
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
            <NavigationBar />
            {/* <Stack spacing={'xs'}>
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
          </Stack> */}
          </Navbar>
        }
        /* aside={
        <MediaQuery smallerThan="sm" styles={{ display: 'none' }}>
          <Aside p="md" hiddenBreakpoint="sm" width={{ sm: 200, lg: 300 }}>
            <Text>Application sidebar</Text>
          </Aside>
        </MediaQuery>
      } */
        footer={
          <Footer height={60} p="md">
            Application footer
          </Footer>
        }
        header={
          <Header height={60} p="md">
            <div style={{ display: 'flex', alignItems: 'center', height: '100%' }}>
              <MediaQuery largerThan="sm" styles={{ display: 'none' }}>
                <Burger opened={opened} onClick={() => setOpened(o => !o)} size="sm" color={theme.colors.gray[6]} mr="xl" />
              </MediaQuery>

              <Title>slotr</Title>
            </div>
          </Header>
        }
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/code" element={<Code />} />
          <Route path="/symbols" element={<Symbols />} />
        </Routes>
      </AppShell>
    </BrowserRouter>
  );
}

export default App;
