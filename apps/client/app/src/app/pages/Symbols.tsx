import { Card, Progress, SegmentedControl, Select, Space, Stack, Title } from '@mantine/core';

interface IHomeProps {
  id?: string;
}

export const Symbols = (props: IHomeProps) => {
  return (
    <div>
      <Stack align="flex-start">
        <Progress style={{ width: '100%' }} size={'sm'} value={50} color="blue" />
        <SegmentedControl size="sm" data={['slotr', 'compiled']} />
        <Space />
      </Stack>
      <Stack>
        <Card>
          <Stack>
            <Title order={3}>[S] Scatter</Title>
            <Select data={['count', 'sequence']} />
            <Select data={['count', 'sequence']} />
            <Select data={['count', 'sequence']} />
          </Stack>
        </Card>
        <Card>
          <Stack>
            <Title order={3}>[H1] High1</Title>
            <Select data={['count', 'sequence']} />
          </Stack>
        </Card>
        <Card>
          <Stack>
            <Title order={3}>[J] Jack</Title>
            <Select data={['count', 'sequence']} />
            <Select data={['count', 'sequence']} />
          </Stack>
        </Card>
      </Stack>
    </div>
  );
};
