import { StrictMode } from 'react';
import * as ReactDOMClient from 'react-dom/client';
import { MantineProvider, ColorSchemeProvider, Global } from '@mantine/core';

import App from './app/App';

const root = ReactDOMClient.createRoot(document.getElementById('root') as HTMLElement);
root.render(
  <StrictMode>
    <ColorSchemeProvider
      colorScheme="dark"
      toggleColorScheme={() => {
        /* */
      }}
    >
      <MantineProvider theme={{ colorScheme: 'dark' }}>
        <Global
          styles={theme => ({
            body: {
              color: theme.colorScheme === 'dark' ? theme.colors.dark[1] : theme.colors.gray[8],
              fontSize: 15,
            },
          })}
        />
        <App />
      </MantineProvider>
    </ColorSchemeProvider>
  </StrictMode>
);
