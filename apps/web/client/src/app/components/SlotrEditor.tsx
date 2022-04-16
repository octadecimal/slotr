import Editor from '@monaco-editor/react';
import { FC } from 'react';
import { useGrammar } from '../hooks/useGrammar';

interface SlotrEditorProps {
  id: string;
  text: string;
  onChange?: (value: string | undefined) => void;
}

export const SlotrEditor: FC<SlotrEditorProps> = (props) => {
  const grammar = useGrammar();

  if (!grammar.isReady) {
    return <div>loading...</div>;
  }

  return (
    <Editor
      width={'480px'}
      height={'480px'}
      language="slotr"
      theme="slotrTheme"
      value={props.text}
      onChange={(text) => props.onChange?.(text)}
      options={{ minimap: { enabled: false }, tabSize: 2 }}
    />
  );
};
