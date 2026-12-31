/**
 * Skill Schema
 * Technical or professional skill with proficiency level
 */

import { Image } from '../../src/types/portfolio';

export default {
  name: 'skill',
  title: 'Skills',
  type: 'document',
  fields: [
    {
      name: 'name',
      title: 'Skill Name',
      type: 'string',
      description: 'e.g., TypeScript, React, Node.js',
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'category',
      title: 'Category',
      type: 'string',
      description: 'Grouping category for the skill',
      options: {
        list: [
          { title: 'Languages', value: 'Languages' },
          { title: 'Frameworks', value: 'Frameworks' },
          { title: 'Tools', value: 'Tools' },
          { title: 'Platforms', value: 'Platforms' },
          { title: 'Databases', value: 'Databases' },
          { title: 'Cloud', value: 'Cloud' },
          { title: 'DevOps', value: 'DevOps' },
          { title: 'Other', value: 'Other' },
        ],
      },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'proficiencyLevel',
      title: 'Proficiency Level',
      type: 'string',
      options: {
        list: [
          { title: 'Beginner', value: 'Beginner' },
          { title: 'Intermediate', value: 'Intermediate' },
          { title: 'Advanced', value: 'Advanced' },
          { title: 'Expert', value: 'Expert' },
        ],
      },
      validation: (Rule: any) => Rule.required(),
    },
    {
      name: 'yearsUsed',
      title: 'Years Using This Skill',
      type: 'number',
      description: 'How many years of experience with this skill',
      validation: (Rule: any) => Rule.min(0).max(50),
    },
    {
      name: 'icon',
      title: 'Skill Icon',
      type: 'image',
      description: 'Optional icon/logo for the skill',
      options: {
        hotspot: true,
      },
      fields: [
        {
          name: 'alt',
          title: 'Alternative Text',
          type: 'string',
        },
      ],
    },
    {
      name: 'order',
      title: 'Display Order',
      type: 'number',
      description: 'Lower numbers appear first within category',
      initialValue: 0,
      validation: (Rule: any) => Rule.min(0),
    },
  ],
  preview: {
    select: {
      title: 'name',
      category: 'category',
      level: 'proficiencyLevel',
      icon: 'icon',
    },
    prepare(value: any) {
      const { title, category, level, icon } = value;
      return {
        title,
        subtitle: `${category} - ${level}`,
        media: icon,
      };
    },
  },
  orderings: [
    {
      title: 'Category, then Order',
      name: 'categoryOrderAsc',
      by: [
        { field: 'category', direction: 'asc' },
        { field: 'order', direction: 'asc' },
      ],
    },
    {
      title: 'Proficiency Level',
      name: 'proficiencyDesc',
      by: [
        { field: 'proficiencyLevel', direction: 'desc' },
        { field: 'category', direction: 'asc' },
      ],
    },
  ],
};
