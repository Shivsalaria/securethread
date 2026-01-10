import React from 'react';
import { Route } from 'react-router-dom';
import { frameworkData } from '../components/layout/Routes';
import TechniquePage from '../components/common/TechniquePage';

/**
 * Helper function to normalize path for route matching
 */
const normalizePath = (path: string): string => {
  return path.toLowerCase().replace(/\s+/g, '-');
};

/**
 * Helper function to get route component for ATLAS routes
 */
const getAtlasRouteComponent = (
  categoryId?: string,
  techniqueName?: string,
  subtechniqueName?: string
): React.ReactElement => {
  // Use generic TechniquePage for all ATLAS routes
  return <TechniquePage categoryId={categoryId} techniqueName={techniqueName} subtechniqueName={subtechniqueName} />;
};

/**
 * Component that generates all ATLAS routes dynamically
 */
const AtlasRoutes: React.FC = () => {
  // Find the mitreAtlas category from frameworkData
  const atlasCategory = frameworkData.find((category) => category.id === 'mitreAtlas');
  
  if (!atlasCategory || !atlasCategory.categories) {
    return null;
  }

  return (
    <>
      {/* Generate routes for all ATLAS categories */}
      {atlasCategory.categories.map((subCategory) => (
        <React.Fragment key={subCategory.id}>
          {subCategory.techniques.map((technique) => {
            // Prefix with parent category ID to avoid conflicts (e.g., /mitreAtlas/reconnaissance/...)
            const techniquePath = `/${atlasCategory.id}/${subCategory.id}/${normalizePath(technique.name)}`;
            
            return (
              <React.Fragment key={technique.name}>
                <Route
                  path={techniquePath}
                  element={getAtlasRouteComponent(subCategory.id, technique.name)}
                />
                {technique.subtechniques?.map((subtechnique) => {
                  const subtechniquePath = `${techniquePath}/${normalizePath(subtechnique.name)}`;
                  return (
                    <Route
                      key={subtechnique.name}
                      path={subtechniquePath}
                      element={getAtlasRouteComponent(subCategory.id, technique.name, subtechnique.name)}
                    />
                  );
                })}
              </React.Fragment>
            );
          })}
        </React.Fragment>
      ))}
    </>
  );
};

export default AtlasRoutes;

