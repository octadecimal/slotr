import { useState } from 'react';
import { CodeEditor } from '../components/CodeEditor';
import { useGrammar } from '../hooks/useGrammar';

interface ICodeProps {
  id?: string;
}

export const Code = (props: ICodeProps) => {
  const [source, setSource] = useState('__TEST__ EXPR 5');
  const grammar = useGrammar(source);

  return (
    <main>
      <CodeEditor error={grammar.error} onChange={v => setSource(v)} />
      {/* <pre>{JSON.stringify(grammar, null, 2)}</pre> */}
    </main>
  );
};
