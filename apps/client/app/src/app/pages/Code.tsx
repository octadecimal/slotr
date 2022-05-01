import { CodeEditor } from '../components/CodeEditor';

interface ICodeProps {
  id?: string;
}

export const Code = (props: ICodeProps) => {
  return (
    <main>
      <CodeEditor />
    </main>
  );
};
