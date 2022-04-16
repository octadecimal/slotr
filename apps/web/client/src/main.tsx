import { ApolloClient, ApolloProvider, InMemoryCache } from '@apollo/client';
import { MantineProvider } from '@mantine/core';
import { StrictMode } from 'react';
import * as ReactDOM from 'react-dom';

import App from './app/App';

const client = new ApolloClient({
  uri: 'http://localhost:3333/graphql',
  cache: new InMemoryCache(),
});

ReactDOM.render(
  <StrictMode>
    <ApolloProvider client={client}>
      <MantineProvider theme={{ colorScheme: 'dark' }}>
        <App />
      </MantineProvider>
    </ApolloProvider>
  </StrictMode>,
  document.getElementById('root')
);
