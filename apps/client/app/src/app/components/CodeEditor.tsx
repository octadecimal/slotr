import { SegmentedControl, Stack } from '@mantine/core';
import Editor from '@monaco-editor/react';
import { useCodeEditor } from '../hooks/useCodeEditor';

interface ICodeEditorProps {
  id?: string;
}

export const CodeEditor = (props: ICodeEditorProps) => {
  const editor = useCodeEditor();

  if (editor.loading) {
    return <div>loading code editor...</div>;
  }

  return (
    <Stack>
      <SegmentedControl size="sm" data={['slotr', 'compiled']} />
      <Editor height={755} theme="vs-dark" language="yaml" options={{ minimap: { enabled: false }, tabSize: 2 }} />
    </Stack>
  );
};
