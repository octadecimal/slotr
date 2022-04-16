import Editor from '@monaco-editor/react';
import { FC } from 'react';

interface JsEditorProps {
  id: string;
  value: string;
}

export const JsEditor: FC<JsEditorProps> = (props) => {
  return (
    <Editor
      width={'480px'}
      height={'480px'}
      defaultLanguage="javascript"
      defaultValue="// some comment"
      value={props.value}
      onChange={(e) => console.log(e)}
      options={{ minimap: { enabled: false }, tabSize: 2 }}
    />
  );
};
