import { QueryClient, QueryClientProvider } from '@tanstack/react-query' // for managing server state and caching
import PropTypes from 'prop-types'
import { HelmetProvider } from 'react-helmet-async' // for managing changes to the document head
import { AuthContextProvider } from './contexts/AuthContext.jsx'
import './App.css'

const queryClient = new QueryClient()

export function App({ children }) {
  return (
    <HelmetProvider>
      <QueryClientProvider client={queryClient}>
        <AuthContextProvider>{children}</AuthContextProvider>
      </QueryClientProvider>
    </HelmetProvider>
  )
}

App.propTypes = {
  children: PropTypes.element.isRequired,
}
