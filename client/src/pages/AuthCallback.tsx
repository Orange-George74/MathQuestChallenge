import React, { useEffect, useState } from 'react';
import { useBedrockPassport } from '@bedrock_org/passport';
import { useNavigate } from 'react-router-dom';
import { usePlayerName } from '../lib/stores/usePlayerName';

const AuthCallback: React.FC = () => {
  const { loginCallback } = useBedrockPassport();
  const { setHasEnteredName } = usePlayerName();
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  useEffect(() => {
    const handleLogin = async () => {
      try {
        const params = new URLSearchParams(window.location.search);
        const token = params.get("token");
        const refreshToken = params.get("refreshToken");
        
        if (!token || !refreshToken) {
          setError("Authentication failed: Missing tokens");
          return;
        }
        
        console.log("Processing login callback with tokens");
        const success = await loginCallback(token, refreshToken);
        
        if (success) {
          console.log("Login successful, retrieving user data");
          
          // Get the current authentication state
          const bedrockAuth = useBedrockPassport();
          
          // Set the user's name from Bedrock Passport if available
          if (bedrockAuth?.user?.name) {
            console.log(`Setting player name: ${bedrockAuth.user.name}`);
            
            usePlayerName.setState({ 
              name: bedrockAuth.user.name,
              hasEnteredName: true 
            });
          }
          
          // Navigate back to the home page after a short delay
          setTimeout(() => {
            navigate("/");
          }, 1000);
        } else {
          setError("Authentication failed: Could not log in");
        }
      } catch (err) {
        console.error("Login error:", err);
        setError("Authentication error occurred");
      }
    };

    handleLogin();
  }, [loginCallback, navigate, setHasEnteredName]);

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-gradient-to-b from-blue-400 to-purple-500 z-50">
      <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 max-w-md w-full mx-4 text-center">
        {error ? (
          <>
            <h2 className="text-2xl font-bold text-red-600 mb-4">Authentication Error</h2>
            <p className="text-gray-700 mb-6">{error}</p>
            <button
              onClick={() => navigate('/')}
              className="py-3 px-6 rounded-lg bg-blue-500 text-white font-bold"
            >
              Return to Home
            </button>
          </>
        ) : (
          <>
            <h2 className="text-2xl font-bold text-blue-800 mb-4">Signing you in...</h2>
            <div className="flex justify-center mb-6">
              <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
            <p className="text-gray-700">Please wait while we complete your authentication.</p>
          </>
        )}
      </div>
    </div>
  );
};

export default AuthCallback;