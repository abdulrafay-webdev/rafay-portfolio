/**
 * Sanity Schemas Index
 * Export all schema types for Sanity Studio
 */

import project from './project';
import caseStudy from './caseStudy';
import aiContext from './aiContext';
import skill from './skill';
import testimonial from './testimonial';

export const schemaTypes = [
  project,
  caseStudy,
  aiContext,
  skill,
  testimonial,
];

export default schemaTypes;
