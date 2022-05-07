import { ActionIcon, Button, Group, Progress, SegmentedControl, Space, Stack } from '@mantine/core';
import Editor, { Monaco } from '@monaco-editor/react';
import * as libmonaco from 'monaco-editor';
import { useRef, useState } from 'react';
import { ArrowLeft, PlayerPlay } from 'tabler-icons-react';
import invariant from 'ts-invariant';
import { useCodeEditor } from '../hooks/useCodeEditor';

const files = {
  slotr: {
    name: 'slotr',
    language: 'yaml',
    value: 'some javascript',
    theme: 'vs-dark',
  },
  js: {
    name: 'style.ts',
    language: 'typescript',
    value: 'some css',
    theme: 'vs-dark',
  },
};

interface ICodeEditorProps {
  id?: string;
  defaultValues?: {
    slotr?: string;
    js?: string;
  };
  onChange?: (value: string) => void;
  error?: any;
}

export const CodeEditor = (props: ICodeEditorProps) => {
  const { monaco, loading } = useCodeEditor();
  const [currentFile, setCurrentFile] = useState<keyof typeof files>('slotr');
  const editorRef = useRef<libmonaco.editor.IStandaloneCodeEditor | null>(null);

  const handleEditorMount = (editor: libmonaco.editor.IStandaloneCodeEditor, monaco: Monaco) => {
    editorRef.current = editor;

    setInterval(() => {
      // randomizeErrors();
    }, 200);

    // randomizeErrors();
  };

  const handleEditorChange = (value: string | undefined, ev: libmonaco.editor.IModelContentChangedEvent) => {
    // randomizeErrors();
    props.onChange?.(value ?? '');
  };

  const markError = (error: any) => {
    // Write none error
    if (!error) {
      const model = editorRef.current?.getModel();
      if (model) {
        monaco?.editor.setModelMarkers(model, 'slotr', []);
      }
      return;
    }

    // Validate
    invariant(monaco, 'Cannot perform operation. Monaco reference not set.');
    invariant(editorRef.current, 'Cannot perform operation. Editor reference not set.');

    // Get current model
    const model = editorRef.current.getModel();
    invariant(model, 'Cannot perform operation. Model not found');

    // Set model markers
    monaco.editor.setModelMarkers(model, 'slotr', [
      {
        startColumn: error.error.token?.token?.col ?? -1,
        endColumn: 1 + error.error.token?.token?.col ?? -1,
        startLineNumber: error.error.token?.token?.line ?? -1,
        endLineNumber: error.error.token?.token?.line ?? -1,
        severity: libmonaco.MarkerSeverity.Error,
        message: error.error.message,
      },
    ]);
  };

  markError(props.error);

  const randomizeErrors = () => {
    // Validate
    invariant(monaco, 'Cannot perform operation. Monaco reference not set.');
    invariant(editorRef.current, 'Cannot perform operation. Editor reference not set.');

    // Get current model
    const model = editorRef.current.getModel();
    invariant(model, 'Cannot perform operation. Model not found');

    // Set model markers
    monaco.editor.setModelMarkers(model, 'slotr', [
      {
        startColumn: 1 + Math.round(Math.random() * model.getLineLength(1)),
        endColumn: 1 + Math.round(Math.random() * model.getLineLength(1)),
        startLineNumber: 1,
        endLineNumber: 1,
        severity: libmonaco.MarkerSeverity.Error,
        message: 'Wow!',
      },
    ]);
  };

  if (loading) {
    return <div></div>;
    // return <Progress animate value={100} />;
  }

  return (
    <Stack>
      {/* <SegmentedControl size="sm" data={['slotr', 'compiled']} onChange={(e: keyof typeof files) => setCurrentFile(e)} /> */}

      <Stack>
        <Group position="apart">
          <Group>
            <Button
              size="sm"
              variant="subtle"
              color="gray"
              leftIcon={<ArrowLeft size={16} />}
              onClick={() => {
                console.log('LOL');
                return window.history.go(-1);
              }}
            >
              Programs
            </Button>
          </Group>
          <Group>
            <SegmentedControl size="sm" data={['slotr', 'ast', 'js']} />
            <Button size="sm" color="green" leftIcon={<PlayerPlay size={16} />}>
              Run
            </Button>
          </Group>
        </Group>
        <Progress style={{ width: '100%' }} size={'sm'} value={50} color="blue" />
        {/* <Space /> */}
      </Stack>
      <Editor
        height={755}
        path={files[currentFile].name}
        defaultValue={props.defaultValues?.['slotr'] ?? 'none'}
        theme={files[currentFile].theme}
        language={files[currentFile].language}
        options={{ minimap: { enabled: false }, tabSize: 2 }}
        saveViewState={false}
        onMount={handleEditorMount}
        onChange={handleEditorChange}
        loading={''}
      />
    </Stack>
  );
};
