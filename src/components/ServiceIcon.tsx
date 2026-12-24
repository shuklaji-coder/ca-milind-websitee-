import React from 'react';
import {
  BookOpenCheck,
  FileCheck2,
  Landmark,
  ShieldCheck,
  TrendingUp,
  Umbrella,
} from 'lucide-react';
import type { ServiceIconKey } from '../data/services';

interface ServiceIconProps {
  name: ServiceIconKey;
  className?: string;
}

export const ServiceIcon: React.FC<ServiceIconProps> = ({ name, className = 'h-6 w-6' }) => {
  switch (name) {
    case 'BookOpenCheck':
      return <BookOpenCheck className={className} strokeWidth={1.4} />;
    case 'ShieldCheck':
      return <ShieldCheck className={className} strokeWidth={1.4} />;
    case 'FileCheck2':
      return <FileCheck2 className={className} strokeWidth={1.4} />;
    case 'Landmark':
      return <Landmark className={className} strokeWidth={1.4} />;
    case 'TrendingUp':
      return <TrendingUp className={className} strokeWidth={1.4} />;
    case 'Umbrella':
      return <Umbrella className={className} strokeWidth={1.4} />;
  }
};
