import { gql, useMutation, useQuery } from '@apollo/client';
import { ActionIcon, Button, Group, Progress, Space, Stack, Table } from '@mantine/core';
import { IProgram } from '@slotr/api';
import { useNavigate } from 'react-router-dom';
import { CornerUpRight, Golf, Trash } from 'tabler-icons-react';

const GetPrograms = gql`
  query GetPrograms($parent: String) {
    getPrograms(parent: $parent) {
      _id
      parent
    }
  }
`;

const CreateProgram = gql`
  mutation CreateProgram($parent: String!) {
    createProgram(parent: $parent) {
      _id
      parent
    }
  }
`;

const usePrograms = () => {
  const getPrograms = useQuery<{ getPrograms: IProgram[] }>(GetPrograms);

  return { loading: getPrograms.loading, data: getPrograms.data?.getPrograms };
};

const useCreateProgram = () => {
  const [mutate, { data, loading }] = useMutation<{ createProgram: IProgram }>(CreateProgram, {
    refetchQueries: [GetPrograms],
  });
  return { mutate, loading };
};

interface IProgramProps {
  //
}

export function Programs() {
  const navigate = useNavigate();
  const programs = usePrograms();
  const create = useCreateProgram();

  if (programs.loading) {
    return <div></div>;
    // return <Progress />;
  }

  return (
    <Stack>
      <Stack>
        <Group>
          <Button onClick={() => create.mutate({ variables: { parent: '/' } })}>New Program</Button>
        </Group>
        <Progress style={{ width: '100%' }} size={'sm'} value={50} color="blue" />
      </Stack>
      <Table highlightOnHover style={{ cursor: 'default' }}>
        <thead>
          <tr>
            <th></th>
            <th>parent</th>
            <th>id</th>
          </tr>
        </thead>
        <tbody>
          {programs.data?.map(p => (
            <tr key={p._id} onDoubleClick={() => navigate(`/programs/${p._id}`)}>
              <td>{p.parent}</td>
              <td>{p._id}</td>
              <td style={{ display: 'flex' }}>
                <ActionIcon>
                  <Trash size={16} />
                </ActionIcon>
                <ActionIcon color="green">
                  <CornerUpRight size={16} />
                </ActionIcon>
              </td>
            </tr>
          ))}
        </tbody>
      </Table>
      {/* <pre>{JSON.stringify(programs.data, null, 2)}</pre> */}
    </Stack>
  );
}
