import { useMonaco } from '@monaco-editor/react';
import { useEffect, useState } from 'react';
import invariant from 'ts-invariant';

export const useGrammar = () => {
  const monaco = useMonaco();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    if (!monaco) {
      return;
    }

    monaco.languages.register({ id: 'slotr' });

    monaco.languages.setMonarchTokensProvider('slotr', {
      tokenizer: {
        root: [
          [/\[error.*/, 'custom-error'],
          [/\[notice.*/, 'custom-notice'],
          [/\[info.*/, 'custom-info'],
          [/\[[a-zA-Z 0-9:]+\]/, 'custom-date'],
          ['store:|lifecycle:|macros:', 'store'],
          ['do:|params:', 'action'],
        ],
      },
    });

    monaco.editor.defineTheme('slotrTheme', {
      base: 'vs',
      inherit: false,
      rules: [
        { token: 'custom-info', foreground: '808080' },
        { token: 'custom-error', foreground: 'ff0000', fontStyle: 'bold' },
        { token: 'custom-notice', foreground: 'FFA500' },
        { token: 'custom-date', foreground: '008800' },
        { token: 'store', foreground: '4488FF', fontStyle: 'bold' },
        { token: 'lifecycle', foreground: '4488FF', fontStyle: 'bold' },
        { token: 'action', foreground: 'AAAAAA', fontStyle: 'bold' },
        { token: 'macros', foreground: '4488FF', fontStyle: 'bold' },
      ],
      colors: {
        'editor.foreground': '#000000',
      },
    });

    console.log('Tokens set.');

    setIsReady(true);
  }, [monaco]);

  return { isReady };
};
