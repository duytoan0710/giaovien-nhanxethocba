// Fix: Import 'React' type to resolve 'React.FC' usage.
import type * as React from 'react';

export interface Role {
  id: string;
  name: string;
  icon: React.FC<{ className?: string }>;
}
