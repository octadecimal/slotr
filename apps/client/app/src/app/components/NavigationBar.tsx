import { Accordion, Tabs } from '@mantine/core';
import { useNavigate } from 'react-router-dom';

interface INavigationBarProps {
  //
}

const tabs = [
  {
    label: 'Programs',
    url: '/programs',
  },
  {
    label: 'Effects',
    url: '/effects',
  },
  {
    label: 'StdLib',
    url: '/stdlib',
  },
];

export function NavigationBar(props: INavigationBarProps) {
  const navigate = useNavigate();

  return (
    <Tabs
      grow
      variant="pills"
      orientation="vertical"
      styles={theme => ({ root: { flexDirection: 'column' }, tabsListWrapper: { marginRight: '0 !important' }, tabLabel: { fontSize: theme.fontSizes.md } })}
      onTabChange={tabIndex => navigate(tabs[tabIndex].url)}
    >
      {tabs.map(tab => (
        <Tabs.Tab label={tab.label} />
      ))}
    </Tabs>
    /* <Accordion multiple>
        <Accordion.Item label={'Programs'}>Cool</Accordion.Item>
        <Accordion.Item label={'Effects'}>Cool</Accordion.Item>
        <Accordion.Item label={'StdLib'}>Cool</Accordion.Item>
      </Accordion> */
  );
}
