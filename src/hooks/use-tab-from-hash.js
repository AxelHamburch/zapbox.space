import { useEffect, useState } from 'react';
import { useLocation } from 'react-router';

const TABS_BY_HASH = { '#portfolio': 'products', '#application': 'application' };

/** The home page's active tab, following the URL hash (`/#portfolio`, `/de#application`). */
export function useTabFromHash() {
  const location = useLocation();
  const [activeTab, setActiveTab] = useState('info');

  // An effect, not the initial state: the prerendered HTML never knows the hash.
  useEffect(() => {
    setActiveTab(TABS_BY_HASH[location.hash] ?? 'info');
  }, [location]);

  return [activeTab, setActiveTab];
}
