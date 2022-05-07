import { gql, useMutation, useQuery } from '@apollo/client';
import { Button, Progress } from '@mantine/core';
import { IProgram } from '@slotr/api';
import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { ArrowLeft } from 'tabler-icons-react';
import invariant from 'ts-invariant';
import { CodeEditor } from '../components/CodeEditor';
import { useGrammar } from '../hooks/useGrammar';

const GetProgram = gql`
  query GetProgram($_id: String!) {
    getProgram(_id: $_id) {
      _id
      parent
      slotr
      js
    }
  }
`;

const UpdateProgram = gql`
  mutation UpdateProgram($_id: String!, $slotr: String!) {
    updateProgram(_id: $_id, slotr: $slotr) {
      _id
      slotr
    }
  }
`;

const useProgram = (_id: string | undefined) => {
  invariant(_id, 'Cannot query program. Undefined program _id.');
  console.log('[useProgram]', _id);
  const { data, loading } = useQuery<{ getProgram: IProgram }>(GetProgram, { variables: { _id } });
  return { data, loading };
};

const useUpdateProgram = () => {
  const [mutate, { data, loading }] = useMutation<{ updateProgram: IProgram }>(UpdateProgram);

  return { mutate };
};

export function Program() {
  const { _id } = useParams();
  const program = useProgram(_id);
  const updateProgram = useUpdateProgram();
  const [source, setSource] = useState('__TEST__ EXPR 5');
  const grammar = useGrammar(source);

  if (program.loading) {
    // return <Progress />;
    return <div></div>;
  }

  return (
    <div>
      {/* <Button leftIcon={<ArrowLeft />} onClick={() => window.history.go(-1)}>
        Programs
      </Button> */}
      <CodeEditor
        error={grammar.error}
        defaultValues={{ slotr: program.data?.getProgram.slotr }}
        onChange={v => {
          setSource(v);
          updateProgram.mutate({ variables: { _id, slotr: v } });
        }}
      />
    </div>
  );
}
