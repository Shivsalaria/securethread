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
  faChevronLeft, faBars
} from '@fortawesome/free-solid-svg-icons';
import { frameworkData } from '../layout/Routes';
import logo from '../../assets/Sandbox-logo-2.png';

library.add(
  faChartLine, faCode, faBug, faGhost, faSync, faLevelUpAlt,
  faShieldAlt, faDownload, faStickyNote, faIdCard, faFolderOpen,
  faServer, faFileExport, faSearch, faUserNinja, faChevronDown, faChevronRight, faChevronLeft,
  faEye, faTools, faShieldVirus, faLock, faLockOpen, faSatelliteDish,
  faNetworkWired, faDatabase, faSitemap, faUserSecret, faExchangeAlt,
  faCloudDownloadAlt, faArrowsAltH, faWrench, faRunning, faBars
);

interface ExpandedCategories {
  [key: string]: boolean;
}

interface ExpandedTechniques {
  [key: string]: boolean;
}

const SIDEBAR_PIN_KEY = 'sidebarPinned';

const RedTeamFramework = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isPinned, setIsPinned] = useState<boolean>(() => {
    const saved = localStorage.getItem(SIDEBAR_PIN_KEY);
    return saved === 'true';
  });
  const [isHovered, setIsHovered] = useState<boolean>(() => {
    const saved = localStorage.getItem(SIDEBAR_PIN_KEY);
    return saved === 'true';
  });
  const [expandedCategories, setExpandedCategories] = useState<ExpandedCategories>(() => {
    const initialState: ExpandedCategories = {};
    frameworkData.forEach(cat => {
      initialState[cat.id] = false;
    });
    return initialState;
  });
  const [expandedTechniques, setExpandedTechniques] = useState<ExpandedTechniques>({});

  const getActiveCategoryFromPath = () => {
    const pathParts = location.pathname.split('/').filter(Boolean);
    if (pathParts.length > 0) {
      return pathParts[0];
    }
    return null;
  };

  // Save pinned state to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem(SIDEBAR_PIN_KEY, isPinned.toString());
  }, [isPinned]);

  useEffect(() => {
    const activeCategory = getActiveCategoryFromPath();
    if (activeCategory) {
      setExpandedCategories(prev => {
        const newState = { ...prev };
        Object.keys(newState).forEach(key => {
          newState[key] = false;
        });
        newState[activeCategory] = true;
        return newState;
      });
    }
  }, [location.pathname]);

  const toggleCategory = (category: string) => {
    setExpandedCategories(prev => {
      const newState = { ...prev };
      Object.keys(newState).forEach(key => {
        newState[key] = false;
      });
      newState[category] = !prev[category];
      return newState;
    });
  };
  
  const toggleTechnique = (categoryId: string, techniqueIndex: number) => {
    const techniqueKey = `${categoryId}-${techniqueIndex}`;
    setExpandedTechniques(prev => ({
      ...prev,
      [techniqueKey]: !prev[techniqueKey]
    }));
  };

  const handleTechniqueClick = (categoryId: string, techniqueName: string) => {
    const path = `/${categoryId}/${encodeURIComponent(techniqueName.toLowerCase().replace(/\s+/g, '-'))}`;
    navigate(path);
  };

  const handleSubTechniqueClick = (categoryId: string, techniqueName: string, subtechniqueName: string) => {
    const path = `/${categoryId}/${encodeURIComponent(techniqueName.toLowerCase().replace(/\s+/g, '-'))}/${encodeURIComponent(subtechniqueName.toLowerCase().replace(/\s+/g, '-'))}`;
    navigate(path);
  };

  const isActiveTab = (categoryId: string, techniqueName: string, subtechniqueName?: string) => {
    const currentPath = location.pathname;
    const techniquePath = `/${categoryId}/${encodeURIComponent(techniqueName.toLowerCase().replace(/\s+/g, '-'))}`;
    
    if (subtechniqueName) {
      const subtechniquePath = `${techniquePath}/${encodeURIComponent(subtechniqueName.toLowerCase().replace(/\s+/g, '-'))}`;
      return currentPath === subtechniquePath;
    }
    
    return currentPath === techniquePath;
  };

  const isExpanded = isPinned || isHovered;

  return (
    <div className={`relative h-screen ${isPinned ? 'w-[300px]' : 'w-[100px]'}`}>
      <div 
        className={`bg-slate-900 b text-white flex flex-col h-screen transition-all duration-300 ${
          isPinned 
            ? 'relative w-full' 
            : `absolute inset-y-0 left-0 z-40 ${isExpanded ? 'w-[300px]' : 'w-[100px]'}`
        }`}
        onMouseEnter={() => !isPinned && setIsHovered(true)}
        onMouseLeave={() => !isPinned && setIsHovered(false)}
      >
      {/* Hamburger Menu Button - Only show when expanded */}
      {isExpanded && (
        <button
          onClick={() => {
            setIsPinned(!isPinned);
            if (!isPinned) {
              setIsHovered(true);
            }
          }}
          className={`absolute top-4 right-2 z-50 p-2 rounded-md transition-all duration-200 ${
            isPinned 
              ? ' hover:bg-blue-700 text-white' 
              : 'hover:bg-slate-700 text-slate-300'
          }`}
          title={isPinned ? "Unpin Sidebar" : "Pin Sidebar"}
        >
          <FontAwesomeIcon 
            icon={isPinned ? faChevronLeft : faBars} 
            className="text-base"
          />
        </button>
      )}

      <Link to="/">
        <div className={`flex items-center p-1 mt-2 mb-2 border-b border-slate-700 ${isExpanded ? 'ml-5' : 'justify-center'}`}>
          <div className={`w-14 h-14 rounded-full flex items-center justify-center text-white font-bold text-lg ${isExpanded ? 'mr-3' : ''}`}>
            <img src={logo} alt="logo" className="w-full h-full object-contain" />
          </div>
          {isExpanded && <h1 className="text-lg font-bold">RED TEAM FRAMEWORK</h1>}
        </div>  
      </Link>

      <div className="p-4 border-b border-slate-700">
        {isExpanded && (
          <button 
            className="w-full bg-slate-800 hover:bg-slate-700 text-white text-sm font-medium py-2 px-4 rounded-lg transition-colors"
            onClick={() => {
              const allExpanded = Object.values(expandedCategories).every(v => v);
              const newState = !allExpanded;
              const newExpandedState: ExpandedCategories = {};
              frameworkData.forEach(cat => {
                newExpandedState[cat.id] = newState;
              });
              setExpandedCategories(newExpandedState);
            }}
          >
            {Object.values(expandedCategories).every(v => v) ? "Collapse All" : "Expand All"}
          </button>
        )}
      </div>

      <ScrollArea className="flex-1">
        <div className={`p-4 space-y-4 ${!isExpanded ? 'flex flex-col items-center' : ''}`}>
          {frameworkData.map((category) => (
            <div key={category.id} className={`bg-slate-800 rounded-lg overflow-hidden border border-slate-700 ${!isExpanded ? 'w-16 mx-auto' : ''}`}>
              <div 
                className={`flex items-center p-3 cursor-pointer hover:bg-slate-700 transition-colors ${!isExpanded ? 'justify-center' : ''}`}
                onClick={() => toggleCategory(category.id)}
              >
                <div className={`flex items-center justify-center mr-3 ${!isExpanded ? 'w-8 text-md ml-3' : 'w-4 h-4 text-base'}`}>
                  <FontAwesomeIcon icon={category.icon} className={`text-slate-300 ${!isExpanded ? 'text-lg' : 'text-base'}`} />
                </div>
                {isExpanded && (
                  <>
                    <h2 className="text-sm font-semibold">{category.title}</h2>
                    <span className="ml-2 text-xs text-slate-400">({category.techniques.length})</span>
                    <FontAwesomeIcon 
                      icon={faChevronDown} 
                      className={`ml-auto transition-transform ${expandedCategories[category.id] ? "rotate-180" : ""}`} 
                    />
                  </>
                )}
              </div>
              
              {isExpanded && expandedCategories[category.id] && (
                <div className="px-4 pb-4 bg-slate-800">
                  <ul className="space-y-2">
                    {category.techniques.map((technique, techniqueIndex) => {
                      const techniqueKey = `${category.id}-${techniqueIndex}`;
                      const isTechniqueExpanded = expandedTechniques[techniqueKey] === true;
                      const isActive = isActiveTab(category.id, technique.name);
                      
                      return (
                        <li key={techniqueIndex} className="mb-2">
                          <div 
                            className={`flex items-center py-2 px-3 text-sm font-medium
                              hover:bg-slate-700 hover:text-white rounded-md cursor-pointer transition-colors
                              ${isActive ? 'bg-slate-700 text-white' : 'text-slate-300'}`}
                            onClick={() => {
                              if (technique.subtechniques && technique.subtechniques.length > 0) {
                                toggleTechnique(category.id, techniqueIndex);
                              } else {
                                handleTechniqueClick(category.id, technique.name);
                              }
                            }}
                          >
                            <div className="w-6 flex justify-center mr-2">
                              {technique.subtechniques && technique.subtechniques.length > 0 ? (
                                <FontAwesomeIcon 
                                  icon={isTechniqueExpanded ? faChevronDown : faChevronRight} 
                                  className="text-xs text-slate-400" 
                                />
                              ) : (
                                <FontAwesomeIcon 
                                  icon={technique.icon} 
                                  className="text-xs text-slate-400" 
                                />
                              )}
                            </div>
                            <span>{technique.name}</span>
                            {technique.subtechniques && technique.subtechniques.length > 0 && (
                              <span className="ml-2 text-xs text-slate-400">({technique.subtechniques.length})</span>
                            )}
                          </div>
                          
                          {isTechniqueExpanded && technique.subtechniques && technique.subtechniques.length > 0 && (
                            <ul className="ml-6 mt-2 space-y-1">
                              {technique.subtechniques.map((subtech, subtechIndex) => {
                                const isSubActive = isActiveTab(category.id, technique.name, subtech.name);
                                return (
                                  <li 
                                    key={subtechIndex}
                                    className={`py-1.5 px-3 text-sm hover:bg-slate-700 
                                      hover:text-white rounded-md cursor-pointer transition-colors
                                      ${isSubActive ? 'bg-slate-700 text-white' : 'text-slate-300'}`}
                                    onClick={() => handleSubTechniqueClick(category.id, technique.name, subtech.name)}
                                  >
                                    <div className="flex items-center">
                                      <div className="w-4 flex justify-center mr-2">
                                        <FontAwesomeIcon 
                                          icon={subtech.icon} 
                                          className="text-xs text-slate-400" 
                                        />
                                      </div>
                                      <span>{subtech.name}</span>
                                    </div>
                                  </li>
                                );
                              })}
                            </ul>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      </ScrollArea>

      {/* <div className="p-4 border-t border-slate-700 flex items-center">
        <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-medium text-sm">
          BK
        </div>
        <div className="ml-3">
          <p className="text-sm font-medium">Bharat Kaistha</p>
          <p className="text-xs text-slate-400">Lead Security Analyst</p>
        </div>
      </div> */}
      </div>
    </div>
  );
};

export default RedTeamFramework;