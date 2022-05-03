import { useEffect, useState } from 'react';
import { useMonaco } from '@monaco-editor/react';

export const useCodeEditor = () => {
  const monaco = useMonaco();
  const [loading, setIsLoading] = useState(true);

  useEffect(() => {
    if (monaco) {
      setIsLoading(false);
    }
  }, [monaco]);

  return { loading, monaco };
};
