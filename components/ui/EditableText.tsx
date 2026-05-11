import React from 'react';

export interface EditableTextProps {
  tag?: keyof JSX.IntrinsicElements;
  className?: string;
  children?: React.ReactNode;
  wpContent?: string;
}

export const EditableText = ({ tag: Tag = 'span', className, children, wpContent }: EditableTextProps) => {
  if (wpContent) {
    return <Tag className={className} dangerouslySetInnerHTML={{ __html: wpContent }} />;
  }
  return (
    <Tag className={className}>
      {children}
    </Tag>
  );
};
