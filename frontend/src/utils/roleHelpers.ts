import { UserRole } from '../contexts/AuthContext';

export const getRoleLabel = (role?: UserRole): string => {
  const labels: Record<UserRole, string> = {
    super_admin: 'Administrateur / President',
    responsable_media: 'Responsable Media',
    responsable_dev_ai: 'Responsable Dev & AI',
    responsable_events: 'Responsable Événements',
    responsable_community: 'Responsable Communauté',
    moderator: 'Modérateur',
    member: 'Membre',
  };

  return role ? labels[role] : 'Membre';
};

export const getRoleColor = (role?: UserRole): string => {
  const colors: Record<UserRole, string> = {
    super_admin: 'from-yellow-400 to-orange-500',
    responsable_media: 'from-purple-400 to-pink-500',
    responsable_dev_ai: 'from-blue-400 to-cyan-500',
    responsable_events: 'from-green-400 to-emerald-500',
    responsable_community: 'from-indigo-400 to-purple-500',
    moderator: 'from-teal-400 to-green-500',
    member: 'from-gray-400 to-gray-500',
  };

  return role ? colors[role] : 'from-gray-400 to-gray-500';
};

export const getRoleBadgeColor = (role?: UserRole): string => {
  const colors: Record<UserRole, string> = {
    super_admin: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    responsable_media: 'bg-purple-100 text-purple-800 border-purple-300',
    responsable_dev_ai: 'bg-blue-100 text-blue-800 border-blue-300',
    responsable_events: 'bg-green-100 text-green-800 border-green-300',
    responsable_community: 'bg-indigo-100 text-indigo-800 border-indigo-300',
    moderator: 'bg-teal-100 text-teal-800 border-teal-300',
    member: 'bg-gray-100 text-gray-800 border-gray-300',
  };

  return role ? colors[role] : 'bg-gray-100 text-gray-800 border-gray-300';
};

export const isAdminRole = (role?: UserRole): boolean => {
  const adminRoles: UserRole[] = [
    'super_admin',
    'responsable_media',
    'responsable_dev_ai',
    'responsable_events',
    'responsable_community',
    'moderator',
  ];

  return role ? adminRoles.includes(role) : false;
};
