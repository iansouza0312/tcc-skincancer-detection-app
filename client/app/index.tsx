import { Redirect } from 'expo-router';

export default function Index() {
  // Redirect to auth by default - in a real app, you'd check authentication state here
  return <Redirect href="/(auth)/signin" />;
}