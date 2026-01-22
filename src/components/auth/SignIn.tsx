import React from 'react';
import AuthSignIn from '@/modules/auth/components/AuthSignIn';

const SignIn: React.FC<{ onSuccess?: () => void }> = ({ onSuccess }) => {
  return <AuthSignIn onSuccess={onSuccess} />;
};

export default SignIn;


