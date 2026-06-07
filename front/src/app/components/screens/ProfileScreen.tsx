import { ProfileHeader } from '../../features/profile/components/ProfileHeader';
import { ProfileMenu } from '../../features/profile/components/ProfileMenu';

interface ProfileScreenProps {
  setScreen: (screen: string) => void;
}

export function ProfileScreen({ setScreen }: ProfileScreenProps) {
  return (
    <div className="flex-1 overflow-y-auto bg-background">
      <ProfileHeader />
      <ProfileMenu
        onNavigate={setScreen}
        onLogout={() => setScreen('auth')}
      />
    </div>
  );
}
