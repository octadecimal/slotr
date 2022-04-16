import './app.css';
import { AppShell, Button, Header, Navbar } from '@mantine/core';
import Editor from '@monaco-editor/react';
import { useGrammar } from './hooks/useGrammar';
import { useEffect, useState } from 'react';

export function App() {
  const grammar = useGrammar();

  if (!grammar.isReady) {
    return <div>loading...</div>;
  }

  return (
    <AppShell
      padding="md"
      navbar={
        <Navbar width={{ base: 300 }} p="xs">
          {/* Navbar content */}
          <Button variant="subtle" size="md">
            models
          </Button>
          <Button variant="subtle">effects</Button>
        </Navbar>
      }
      header={
        <Header height={60} p="xs">
          <h1>slotr</h1>
          {/* Header content */}
        </Header>
      }
    >
      <Editor
        height={'100%'}
        language="slotr"
        theme="slotrTheme"
        options={{ minimap: { enabled: false }, tabSize: 2 }}
      />
    </AppShell>
  );
}

export default App;
