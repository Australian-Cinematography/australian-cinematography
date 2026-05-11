'use client';
import React from 'react';

// Client component for the editable text capability
export const ET = ({ tag: Tag = 'span', className, children }: { tag?: any, className?: string, children: React.ReactNode }) => {
  return (
    <Tag contentEditable={true} suppressContentEditableWarning={true} className={`${className} outline-none focus:ring-1 focus:ring-white/30 focus:ring-offset-0`}>
      {children}
    </Tag>
  );
};
