import { Avatar } from '@org/design-system';
import { useAuth } from './authProvider';
import { getInitials } from '@org/utils';

export function UserAvatar() {
  const { user } = useAuth();
  const userInitials = getInitials(user?.name ?? '');
  return (
    <Avatar>
      {userInitials}
    </Avatar>
  );
}