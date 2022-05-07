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
    label: 'Symbols',
    url: '/symbols',
  },
  {
    label: 'Reels',
    url: '/reels',
  },
  {
    label: 'Effects',
    url: '/effects',
  },
  {
    label: 'Functions',
    url: '/functions',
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
        <Tabs.Tab key={tab.label} label={tab.label} />
      ))}
    </Tabs>
  );
}
