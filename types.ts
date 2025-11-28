import React from 'react';

export type Language = 'en' | 'jp';

export interface DocSection {
  id: string;
  titleEn: string;
  titleJp: string;
  contentEn: string; // Markdown string
  contentJp: string; // Markdown string
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
}

export interface NavItem {
  id: string;
  label: string;
}