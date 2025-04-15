import React, { createContext, useContext, ReactNode } from 'react';
import { BedrockPassportProvider, useBedrockPassport } from '@bedrock_org/passport';
import '@bedrock_org/passport/dist/style.css';

interface BedrockPassportContextProps {
  children: ReactNode;
}

const BedrockPassportContext = createContext<null>(null);

export const BedrockPassportWrapper: React.FC<BedrockPassportContextProps> = ({ children }) => {
  return (
    <BedrockPassportProvider
      baseUrl="https://api.bedrockpassport.com"
      authCallbackUrl={window.location.origin + '/auth/callback'} // Dynamically set to current origin
      tenantId="orange-abc123" // Replace with your actual tenant ID
    >
      {children}
    </BedrockPassportProvider>
  );
};

// This hook re-exports the useBedrockPassport hook so components don't need to import it directly
export const useAuth = useBedrockPassport;