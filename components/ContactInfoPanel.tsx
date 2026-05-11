import React from 'react';
import { EditableText } from '@/components/ui/EditableText';
import { IconMail, IconMapPin } from '@/components/Icons';

export const ContactInfoPanel = () => (
  <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-8 md:p-10">
    <EditableText tag="p" className="text-sm uppercase tracking-[0.35em] text-white/42">Contact Information</EditableText>
    <EditableText tag="h1" className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">Let’s plan your next production.</EditableText>
    <EditableText tag="p" className="mt-6 max-w-xl text-base leading-8 text-white/66">Share your production details, preferred crew, shoot locations and required deliverables. We handle wedding, property and corporate productions across Australia.</EditableText>
    
    <div className="mt-10 space-y-5 text-sm text-white/72">
      <div className="flex items-center gap-3">
        <IconMail className="h-4 w-4 text-white" />
        <EditableText tag="span">umair230332@gmail.com</EditableText>
      </div>
      <div className="flex items-center gap-3">
        <IconMapPin className="h-4 w-4 text-white" />
        <EditableText tag="span">Melbourne • Sydney • Brisbane • Gold Coast • Perth</EditableText>
      </div>
    </div>
    
    <div className="mt-10 rounded-[1.6rem] border border-white/10 bg-white/[0.03] p-5">
      <EditableText tag="p" className="text-xs uppercase tracking-[0.28em] text-white/42">Best for</EditableText>
      <EditableText tag="p" className="mt-3 text-sm leading-7 text-white/70">Weddings, real estate campaigns, testimonials, launch events, commercial productions, branded content and multi-location shoots.</EditableText>
    </div>
  </div>
);
