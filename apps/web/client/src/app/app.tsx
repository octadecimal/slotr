import { gql, useMutation } from '@apollo/client';
import {
  Alert,
  AppShell,
  Button,
  Group,
  Header,
  Navbar,
  Stack,
} from '@mantine/core';
import Editor from '@monaco-editor/react';
import { useState } from 'react';
import './app.css';
import { JsEditor } from './components/JsEditor';
import { SlotrEditor } from './components/SlotrEditor';
import { useGrammar } from './hooks/useGrammar';
import * as dsl from '@slotr/dsl';

import GRAMMAR from '../../../../../grammar.js';
// const GRAMMAR = require('../../../grammar.js');

const RAW =
  'store:\na: 5\nb: 3\nc: 9\n\nlifecycle:\ncoolStuff:\ndo: spin\nparams:\na: $a\nb: $b\nneatStuff:\ndo: count\nparams:\na: 5\nb: 6';

const PING_QUERY = gql`
  query {
    ping
  }
`;

const COMPILE_QUERY = gql`
  mutation ($raw: String!) {
    compileModel(raw: $raw)
  }
`;
const RUN_QUERY = gql`
  mutation ($raw: String!) {
    runModel(raw: $raw)
  }
`;

export function App() {
  // const ping = useQuery(PING_QUERY);
  const [compile, compileStatus] = useMutation(COMPILE_QUERY);
  const [run, runStatus] = useMutation(RUN_QUERY);
  const grammar = useGrammar();
  const [slotrCode, setSlotrCode] = useState('');

  if (!grammar.isReady) {
    return <div>loading...</div>;
  }

  return (
    <AppShell
      padding="md"
      navbar={
        <Navbar width={{ base: 300 }} p="xs">
          {/* Navbar content */}
          <Button variant="subtle">models</Button>
          <Button variant="subtle">effects</Button>
        </Navbar>
      }
      header={
        <Header height={60} p="xs">
          {/* {ping.data && <pre>{JSON.stringify(ping.data)}</pre>} */}
          <h1>slotr</h1>
          {/* Header content */}
        </Header>
      }
    >
      <Group>
        <Button onClick={() => compile({ variables: { raw: slotrCode } })}>
          compile
        </Button>
        <Button onClick={() => run({ variables: { raw: slotrCode } })}>
          run
        </Button>
      </Group>
      <Stack>
        {compileStatus.error?.message && (
          <Alert title="Compile error" color="red">
            <pre>{compileStatus.error.message}</pre>
          </Alert>
        )}
        {/* {runStatus.error && <div>uh oh</div>} */}
      </Stack>
      <Group>
        <SlotrEditor
          id="main"
          text={slotrCode}
          onChange={(v) => {
            dsl.compile(v ?? '', GRAMMAR as any);
            setSlotrCode(v ?? '');
          }}
        />
        <JsEditor
          id="js"
          value={compileStatus.data?.compileModel ?? 'waiting...'}
        />
      </Group>
    </AppShell>
  );
}

export default App;
