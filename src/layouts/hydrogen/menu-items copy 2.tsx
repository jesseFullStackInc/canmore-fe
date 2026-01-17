import { DUMMY_ID } from '@/config/constants';
import { routes } from '@/config/routes';
import {
  PiFolderUserDuotone,
  PiShapesDuotone,
} from 'react-icons/pi';

// Note: do not add href in the label object, it is rendering as label
export const menuItems = [
  {
    name: 'Getting Started',
  },
   {
    name: 'Onboarding',
    href: routes.onboarding.main,
    icon: <PiShapesDuotone />
  },
  {
      name: 'CRM',
      href: routes.crm.dashboard,
      icon: <PiFolderUserDuotone />,
    },
    
  
];
