import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HomeScreen } from './components/screens/HomeScreen';
import { AuthScreen } from './components/screens/AuthScreen';
import { SearchScreen } from './components/screens/SearchScreen';
import { PollutionScreen } from './components/screens/PollutionScreen';
import { VehicleScreen } from './components/screens/VehicleScreen';
import { ProfileScreen } from './components/screens/ProfileScreen';

export default function App() {
  const [screen, setScreen] = useState('auth');

  const isAuth = screen === 'auth';

  const screenMap: Record<string, JSX.Element> = {
    auth: <AuthScreen setScreen={setScreen} />,
    home: <HomeScreen setScreen={setScreen} />,
    search: <SearchScreen />,
    pollution: <PollutionScreen />,
    vehicle: <VehicleScreen />,
    profile: <ProfileScreen setScreen={setScreen} />,
  };

  return (
    <div className="size-full flex flex-col bg-background overflow-hidden">
      {!isAuth && <Navbar screen={screen} setScreen={setScreen} />}
      <div className="flex-1 overflow-hidden flex flex-col">
        {screenMap[screen] || screenMap['home']}
      </div>
    </div>
  );
}