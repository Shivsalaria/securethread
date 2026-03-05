import { useState, useEffect } from 'react';
import { ScrollArea } from "@/components/ui/scroll-area";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { library } from '@fortawesome/fontawesome-svg-core';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import {
  faChartLine, faCode, faBug, faGhost, faSync, faLevelUpAlt,
  faShieldAlt, faDownload, faStickyNote, faIdCard, faFolderOpen,
  faServer, faFileExport, faSearch, faUserNinja, faChevronDown,
  faEye, faTools, faShieldVirus, faLock, faLockOpen, faSatelliteDish,
  faNetworkWired, faDatabase, faSitemap, faUserSecret, faExchangeAlt,
  faCloudDownloadAlt, faArrowsAltH, faWrench, faRunning, faChevronRight,
  faChevronLeft, faBars, faSignOutAlt, faUser, faHome
} from '@fortawesome/free-solid-svg-icons';
import { frameworkData } from '../layout/Routes';
import logo from '../../assets/Sandbox-logo-2.png';
import { useAppSelector } from '@/redux/store/hooks';

// Initialize FontAwesome library
library.add(
  faChartLine, faCode, faBug, faGhost, faSync, faLevelUpAlt,
  faShieldAlt, faDownload, faStickyNote, faIdCard, faFolderOpen,
  faServer, faFileExport, faSearch, faUserNinja, faChevronDown, faChevronRight, faChevronLeft,
  faEye, faTools, faShieldVirus, faLock, faLockOpen, faSatelliteDish,
  faNetworkWired, faDatabase, faSitemap, faUserSecret, faExchangeAlt,
  faCloudDownloadAlt, faArrowsAltH, faWrench, faRunning, faBars, faSignOutAlt, faUser, faHome
);

interface ExpandedStates {
  [key: string]: boolean;
}

// Props interface
interface SidebarProps {
  isPinned: boolean;
  onLogoutClick: () => void;
}

const RedTeamSidebar: React.FC<SidebarProps> = ({ isPinned, onLogoutClick }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const chatUnread = useAppSelector((state) => state.chat.unreadCount);

  // State for the layout
  const [activeCategory, setActiveCategory] = useState<string>('');
  // Internal hover state only
  const [isPanelHovered, setIsPanelHovered] = useState(false);
  // State for accordion items in the panel
  const [expandedItems, setExpandedItems] = useState<ExpandedStates>({});

  // When user unpins, collapse sidebar immediately (don't wait for mouse leave)
  useEffect(() => {
    if (!isPinned) {
      setIsPanelHovered(false);
    }
  }, [isPinned]);

  // Determine active category based on current path
  useEffect(() => {
    const pathParts = location.pathname.split('/').filter(Boolean);

    // Default to Dashboard if root
    if (pathParts.length === 0) {
      setActiveCategory('dashboard');
      return;
    }

    const currentRoot = pathParts[0]; // e.g., 'reconnaissance', 'dashboard', 'mitreAttack', or 'mitreAtlas'

    // Find which main category this path belongs to
    // IMPORTANT: Check parent category ID first to avoid conflicts between mitreAttack and mitreAtlas
    const matchedCategory = frameworkData.find(cat => {
      // For nested categories (mitreAttack, mitreAtlas), check if first path part matches category ID
      if (cat.categories && pathParts.length > 1) {
        // First check if the first path part matches this category ID
        if (cat.id === currentRoot) {
          // Then check if second path part matches a sub-category
          const secondPart = pathParts[1];
          return cat.categories.some(sub => sub.id === secondPart);
        }
        return false;
      }

      // Direct match for non-nested categories (e.g. id="dashboard")
      if (cat.id === currentRoot) return true;

      // Legacy support: if path is just the sub-category ID (old format)
      // Only match if no parent category ID is in the path
      if (cat.categories && pathParts.length === 1) {
        return cat.categories.some(sub => sub.id === currentRoot);
      }
      return false;
    });

    if (matchedCategory) {
      setActiveCategory(matchedCategory.id);

      // Auto-expand logic for nested items
      if (matchedCategory.categories) {
        matchedCategory.categories.forEach(sub => {
          // Check if we are in this sub-category
          // New format: /mitreAttack/reconnaissance/... (pathParts[0] = mitreAttack, pathParts[1] = reconnaissance)
          // Legacy format: /reconnaissance/... (pathParts[0] = reconnaissance)
          const subCategoryMatch =
            (pathParts.length > 1 && pathParts[1] === sub.id) || // New format with parent prefix
            (pathParts.length > 0 && pathParts[0] === sub.id);   // Legacy format

          if (subCategoryMatch) {
            setExpandedItems(prev => ({ ...prev, [sub.id]: true }));

            // Check for technique (level 2 or 3 depending on format)
            // New format: /mitreAttack/reconnaissance/active-scanning (pathParts[2] = technique)
            // Legacy format: /reconnaissance/active-scanning (pathParts[1] = technique)
            const techniqueIndex = pathParts[0] === matchedCategory.id ? 2 : 1;
            if (pathParts.length > techniqueIndex) {
              const techniqueSlug = pathParts[techniqueIndex];
              const tech = sub.techniques.find(t =>
                encodeURIComponent(t.name.toLowerCase().replace(/\s+/g, '-')) === techniqueSlug
              );

              if (tech) {
                const techKey = `${sub.id}-${tech.name}`;
                // If it has subtechniques, expand it
                if (tech.subtechniques && tech.subtechniques.length > 0) {
                  setExpandedItems(prev => ({ ...prev, [techKey]: true }));
                }
              }
            }
          }
        });
      }
    }
  }, [location.pathname]);

  const handleRailItemClick = (categoryId: string) => {
    setActiveCategory(categoryId);
    if (!isPinned) {
      setIsPanelHovered(true);
    }

    // Find the category data
    const categoryData = frameworkData.find(c => c.id === categoryId);

    if (categoryData) {
      // If category has techniques (like Dashboard), navigate to first technique
      if (categoryData.techniques && categoryData.techniques.length > 0) {
        const firstTech = categoryData.techniques[0];
        const firstTechPath = `/${categoryId}/${encodeURIComponent(firstTech.name.toLowerCase().replace(/\s+/g, '-'))}`;
        navigate(firstTechPath);
      }
      // If category has nested categories (like MITRE ATT&CK or MITRE ATLAS), navigate to first category
      else if (categoryData.categories && categoryData.categories.length > 0) {
        const firstSubCat = categoryData.categories[0];

        // Expand the first sub-category
        setExpandedItems(prev => ({ ...prev, [firstSubCat.id]: true }));

        // If first sub-category has techniques, navigate to first technique
        // Prefix with parent category ID to avoid conflicts
        if (firstSubCat.techniques && firstSubCat.techniques.length > 0) {
          const firstTech = firstSubCat.techniques[0];
          // Special handling for home pages
          if (firstSubCat.id === 'attackHome' && firstTech.name === 'Attack Home') {
            navigate(`/${categoryId}/${firstSubCat.id}/attack-home`);
          } else if (firstSubCat.id === 'atlasHome' && firstTech.name === 'ATLAS Home') {
            navigate(`/${categoryId}/${firstSubCat.id}/atlas-home`);
          } else {
            const firstTechPath = `/${categoryId}/${firstSubCat.id}/${encodeURIComponent(firstTech.name.toLowerCase().replace(/\s+/g, '-'))}`;
            navigate(firstTechPath);
          }
        } else {
          // Otherwise navigate to the sub-category itself
          navigate(`/${categoryId}/${firstSubCat.id}`);
        }
      }
    }
  };

  const toggleAccordion = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setExpandedItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };


  const isPanelVisible = isPinned || isPanelHovered;

  // Helper to get active category data
  const currentCategoryData = frameworkData.find(c => c.id === activeCategory);

  return (
    <div className="flex h-screen bg-[#1d1d26]" onMouseLeave={() => !isPinned && setIsPanelHovered(false)}>

      {/* 1. Navigation Rail (Fixed Left) */}
      <div
        className="w-[80px] bg-[#1d1d26] flex flex-col items-center py-6 z-30 border-r border-slate-800 flex-shrink-0 h-full relative"
        onMouseEnter={() => !isPinned && setIsPanelHovered(true)}
      >
        {/* Logo */}
        <div className="w-16 h-16 mb-8 rounded-md flex items-center justify-center p-2 shadow-lg shadow-indigo-900/20 cursor-pointer transition-transform hover:scale-105"
          onClick={() => navigate('/dashboard/dashboard')}>
          <img src={logo} alt="RTF" className="w-full h-full object-contain filter brightness-200" />
        </div>

        {/* Rail Icons */}
        <ScrollArea className="flex-1 w-full flex flex-col items-center gap-6 overflow-visible px-2 no-scrollbar">
          <div className="flex flex-col gap-4 items-center w-full pb-4">
            {frameworkData.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <div key={cat.id} className="group relative w-full flex justify-center">
                  <button
                    onClick={() => handleRailItemClick(cat.id)}
                    className={`w-12 h-12 rounded-md flex items-center justify-center transition-all duration-300 relative
                      ${isActive
                        ? 'bg-indigo-600/10 text-indigo-400 shadow-[0_0_15px_rgba(99,102,241,0.15)] ring-1 ring-indigo-500/20'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800'
                      }`}
                  >
                    <FontAwesomeIcon icon={cat.icon} size="lg" className="transition-transform group-hover:scale-110" />

                    {/* Unread badge for Chat */}
                    {cat.id === 'chat' && chatUnread > 0 && (
                      <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center px-1 leading-none shadow-lg shadow-red-900/40 ring-2 ring-[#1d1d26]">
                        {chatUnread > 99 ? '99+' : chatUnread}
                      </span>
                    )}

                    {/* Active Bar Indicator */}
                    {isActive && (
                      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-indigo-500 rounded-r-full" />
                    )}
                  </button>

                  {/* Tooltip */}
                  {!isPanelVisible && (
                    <div className="absolute left-16 top-1/2 -translate-y-1/2 bg-slate-900 text-white text-xs font-semibold py-1.5 px-3 rounded-md opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap z-50 shadow-xl border border-slate-700">
                      {cat.title}
                      <div className="absolute top-1/2 -left-1 -translate-y-1/2 border-r-4 border-r-slate-900 border-y-4 border-y-transparent h-0 w-0"></div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </ScrollArea>

        {/* Bottom Actions */}
        <div className="mt-auto flex flex-col gap-4 items-center w-full pt-6 border-t border-slate-800 pb-6">
          <button
            onClick={() => navigate('/profile')}
            className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
              location.pathname === '/profile'
                ? 'text-indigo-400 bg-indigo-600/10 shadow-[0_0_15px_rgba(99,102,241,0.15)] ring-1 ring-indigo-500/20'
                : 'text-slate-500 hover:text-white hover:bg-slate-800'
            }`}
            title="Profile"
          >
            <FontAwesomeIcon icon={faUser} />
          </button>
          <button
            onClick={onLogoutClick}
            className="w-10 h-10 rounded-lg text-slate-500 hover:text-red-400 hover:bg-slate-800 flex items-center justify-center transition-colors"
            title="Logout"
          >
            <FontAwesomeIcon icon={faSignOutAlt} />
          </button>
        </div>
      </div>

      {/* 2. Detail Panel (Expandable) */}
      <div
        className={`bg-[#1d1d26] border-r border-slate-700/50 flex flex-col transition-all duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] relative overflow-hidden h-full
          ${isPanelVisible ? 'w-[280px] opacity-100 translate-x-0' : 'w-0 opacity-0 -translate-x-4'}
        `}
        onMouseEnter={() => setIsPanelHovered(true)}
      >
        <div className="flex flex-col h-full w-[280px]">

          {/* Panel Header */}
          <div className="p-2 flex flex-col justify-center px-6  border-slate-700/50 flex-shrink-0 bg-slate-800/20">
            <span className="text-xs font-bold text-indigo-400 tracking-wider uppercase mb-1">
              {currentCategoryData?.title ? 'Menu' : 'SATLAS'}
            </span>
            <h2 className="text-xl font-bold text-white tracking-tight truncate">
              {currentCategoryData?.title || 'Select Category'}
            </h2>
          </div>

          {/* Panel Content (Scrollable) */}
          <ScrollArea className="flex-1">
            <div className="p-4 space-y-3">
              {currentCategoryData?.categories ? (
                // Case 1: Nested Categories (e.g. MITRE ATT&CK -> Tactics list)
                <>
                  {currentCategoryData.categories.map((subCat) => {
                    const isCatExpanded = expandedItems[subCat.id];

                    return (
                      <div key={subCat.id} className="rounded-lg bg-slate-800/30 overflow-hidden border border-slate-700/30 transition-all duration-200">
                        <button
                          onClick={(e) => toggleAccordion(subCat.id, e)}
                          className={`w-full flex items-center justify-between p-3 text-sm font-semibold transition-colors text-left
                         ${isCatExpanded ? 'text-white bg-slate-700/40' : 'text-slate-300 hover:bg-slate-700/30'}`}
                        >
                          <div className="flex items-center gap-3">
                            <FontAwesomeIcon icon={subCat.icon} className={`w-4 transition-colors ${isCatExpanded ? 'text-indigo-400' : 'text-slate-500'}`} />
                            <span className="truncate">{subCat.title}</span>
                          </div>
                          <FontAwesomeIcon
                            icon={faChevronDown}
                            className={`text-slate-500 text-xs transition-transform duration-300 ${isCatExpanded ? 'rotate-180' : ''}`}
                          />
                        </button>

                        {/* Techniques List (Level 2) - Animated container */}
                        <div
                          className={`grid transition-[grid-template-rows] duration-300 ease-in-out ${isCatExpanded ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}
                        >
                          <div className="overflow-hidden">
                            <div className="px-2 pb-2 pt-1 space-y-1 bg-black/10">

                              {/* Loop through Techniques */}
                              {subCat.techniques.map((tech, idx) => {
                                const hasSubtechniques = tech.subtechniques && tech.subtechniques.length > 0;
                                const techKey = `${subCat.id}-${tech.name}`;
                                const isTechExpanded = expandedItems[techKey];

                                // Helper path builder - prefix with parent category ID to avoid conflicts
                                const buildTechPath = () => {
                                  // Special handling for home pages
                                  if (subCat.id === 'attackHome' && tech.name === 'Attack Home') {
                                    return `/${activeCategory}/${subCat.id}/attack-home`;
                                  } else if (subCat.id === 'atlasHome' && tech.name === 'ATLAS Home') {
                                    return `/${activeCategory}/${subCat.id}/atlas-home`;
                                  } else {
                                    return `/${activeCategory}/${subCat.id}/${encodeURIComponent(tech.name.toLowerCase().replace(/\s+/g, '-'))}`;
                                  }
                                };

                                return (
                                  <div key={`${subCat.id}-${idx}`}>
                                    {hasSubtechniques ? (
                                      // Technique WITH Sub-techniques (Nested Accordion)
                                      <div className="mt-1">
                                        <button
                                          onClick={(e) => toggleAccordion(techKey, e)}
                                          className={`w-full flex items-center justify-between py-2 px-3 pl-8 rounded-md text-xs font-medium transition-colors text-left
                                        ${isTechExpanded ? 'text-indigo-300 bg-white/5' : 'text-slate-400 hover:text-white hover:bg-white/5'}
                                      `}
                                        >
                                          <div className="flex items-center gap-2 truncate">
                                            <div className="w-1 h-1 rounded-full bg-current opacity-50" />
                                            <span className="truncate">{tech.name}</span>
                                          </div>
                                          <FontAwesomeIcon
                                            icon={faChevronDown}
                                            className={`text-[10px] opacity-70 transition-transform duration-200 ${isTechExpanded ? 'rotate-180' : ''}`}
                                          />
                                        </button>

                                        {/* Sub-techniques List (Level 3) */}
                                        {isTechExpanded && (
                                          <div className="pl-6 mt-1 space-y-0.5 border-l border-slate-700/30 ml-9 my-1">
                                            {tech.subtechniques?.map((subTech, subIdx) => {
                                              const subTechPath = `${buildTechPath()}/${encodeURIComponent(subTech.name.toLowerCase().replace(/\s+/g, '-'))}`;
                                              const isSubActive = location.pathname === subTechPath;

                                              return (
                                                <Link
                                                  key={subIdx}
                                                  to={subTechPath}
                                                  className={`block py-1.5 px-3 rounded text-[11px] font-medium transition-colors truncate
                                                ${isSubActive
                                                      ? 'text-white bg-indigo-500/20 border-l-2 border-indigo-500 -ml-[1px]'
                                                      : 'text-slate-500 hover:text-indigo-300 hover:bg-white/5'
                                                    }
                                              `}
                                                >
                                                  {subTech.name}
                                                </Link>
                                              );
                                            })}
                                          </div>
                                        )}
                                      </div>
                                    ) : (
                                      // Technique WITHOUT Sub-techniques (Direct Link)
                                      <Link
                                        to={buildTechPath()}
                                        className={`block py-2 px-3 pl-8 rounded-md text-xs font-medium transition-all truncate
                                      ${location.pathname === buildTechPath()
                                            ? 'text-white bg-indigo-500/20 shadow-sm'
                                            : 'text-slate-400 hover:text-white hover:bg-white/5'
                                          }
                                    `}
                                      >
                                        <div className="flex items-center gap-2">
                                          <div className={`w-1 h-1 rounded-full ${location.pathname === buildTechPath() ? 'bg-indigo-400' : 'bg-slate-600'} transition-colors`} />
                                          <span>{tech.name}</span>
                                        </div>
                                      </Link>
                                    )}
                                  </div>
                                );
                              })}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </>
              ) : (
                // Case 2: Flat List (e.g. Dashboard, Teams)
                <div className="space-y-1">
                  {currentCategoryData?.techniques.map((tech, idx) => {
                    const techPath = `/${activeCategory}/${encodeURIComponent(tech.name.toLowerCase().replace(/\s+/g, '-'))}`;
                    const isActive = location.pathname === techPath;
                    return (
                      <div key={idx} className="group">
                        <Link
                          to={techPath}
                          className={`flex items-center gap-3 p-2 rounded-md transition-all group-hover:shadow-lg group-hover:shadow-black/20
                             ${isActive ? 'bg-indigo-500/20 shadow-md shadow-indigo-900/40 text-white' : 'text-slate-300 hover:text-white hover:bg-slate-800'}`}
                        >
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors shadow-inner shadow-black/20
                             ${isActive ? 'bg-white/20 text-white' : 'bg-slate-800 group-hover:bg-indigo-500 group-hover:text-white'}`}>
                            <FontAwesomeIcon icon={tech.icon} className="text-sm" />
                          </div>
                          <span className="text-sm font-medium">{tech.name}</span>
                        </Link>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Fallback */}
              {(!currentCategoryData?.categories && (!currentCategoryData?.techniques || currentCategoryData.techniques.length === 0)) && (
                <div className="flex flex-col items-center justify-center h-40 text-slate-500">
                  <FontAwesomeIcon icon={faGhost} className="text-2xl mb-2 opacity-20" />
                  <p className="text-sm font-medium">No items found</p>
                  <p className="text-xs opacity-60">Category is empty</p>
                </div>
              )}
            </div>
          </ScrollArea>

          {/* User Profile */}
          {/* <div className="p-4 border-t border-slate-700/50 bg-slate-800/20">
            <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/5 transition-colors cursor-pointer group">
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm shadow-lg ring-2 ring-transparent group-hover:ring-indigo-500/50 transition-all">
                S
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white truncate">Shiv Salaria</p>
                <p className="text-xs text-slate-400 truncate group-hover:text-indigo-300 transition-colors">Lead Security Analyst</p>
              </div>
              <FontAwesomeIcon icon={faSignOutAlt} className="text-slate-500 hover:text-red-400 transition-colors" />
            </div>
          </div> */}
        </div>
      </div>

    </div>
  );
};

export default RedTeamSidebar;