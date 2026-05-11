"use client";

import React, { useState } from 'react';
import { EditableText } from '@/components/ui/EditableText';
import { IconPlus, IconTrash2 } from '@/components/Icons';

export interface ContactFormPanelProps {
  specialistOptions: string[];
}

export const ContactFormPanel = ({ specialistOptions }: ContactFormPanelProps) => {
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', contactNumber: '', email: '',
    date: '', startTime: '', endTime: '',
    contactOnDayName: '', contactOnDayNumber: '',
    brief: '', deliverables: ''
  });
  const [specialists, setSpecialists] = useState<string[]>([]);
  const [addresses, setAddresses] = useState<string[]>([""]);
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const toggleSpecialist = (spec: string) => {
    setSpecialists(prev => 
      prev.includes(spec) ? prev.filter(s => s !== spec) : [...prev, spec]
    );
  };

  const handleAddressChange = (index: number, value: string) => {
    const newAddrs = [...addresses];
    newAddrs[index] = value;
    setAddresses(newAddrs);
  };

  const addAddressField = () => {
    if (addresses.length < 5) setAddresses([...addresses, ""]);
  };

  const removeAddress = (index: number) => {
    if (addresses.length > 1) {
      setAddresses(addresses.filter((_, i) => i !== index));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    const cleanedAddresses = addresses.map(a => a.trim()).filter(Boolean);
    const subject = `New Enquiry - ${formData.firstName || "Client"} ${formData.lastName || ""}`.trim();
    
    const bodyLines = [
      "New website enquiry\n",
      "CLIENT",
      `First Name: ${formData.firstName}`,
      `Last Name: ${formData.lastName}`,
      `Contact Number: ${formData.contactNumber}`,
      `Email: ${formData.email}\n`,
      "JOB",
      `Specialist: ${specialists.length ? specialists.join(", ") : "Not specified"}`,
      `Date: ${formData.date || "Not specified"}`,
      `Times: ${formData.startTime || "-"} to ${formData.endTime || "-"}`,
      `Addresses: ${cleanedAddresses.length ? cleanedAddresses.join(" | ") : "Not specified"}`,
      `Contact On Day Name: ${formData.contactOnDayName}`,
      `Contact On Day Number: ${formData.contactOnDayNumber}\n`,
      "BRIEF",
      formData.brief || "Not specified",
      "\nDELIVERABLES",
      formData.deliverables || "Not specified"
    ];

    const body = bodyLines.join("\n");
    const mailtoHref = `mailto:umair230332@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    window.location.href = mailtoHref;
    setSubmitted(true);
    setIsSubmitting(false);
  };

  return (
    <div className="rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] p-8 md:p-10">
      <EditableText tag="p" className="text-sm uppercase tracking-[0.35em] text-white/42">Enquiry Form</EditableText>
      <EditableText tag="h2" className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">Tell us what you need.</EditableText>
      <EditableText tag="p" className="mt-4 text-sm leading-7 text-white/62">Fill out the brief below with your preferred crew, timings, locations and deliverables.</EditableText>

      <form onSubmit={handleSubmit} className="mt-8 space-y-8">
        <div>
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.28em] text-white/46">Client</p>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-xs font-medium uppercase tracking-[0.24em] text-white/48">First Name</label>
              <input type="text" name="firstName" value={formData.firstName} onChange={handleInputChange} required placeholder="First Name" className="w-full rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/32 outline-none transition focus:border-white/30" />
            </div>
            <div>
              <label className="mb-2 block text-xs font-medium uppercase tracking-[0.24em] text-white/48">Last Name</label>
              <input type="text" name="lastName" value={formData.lastName} onChange={handleInputChange} required placeholder="Last Name" className="w-full rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/32 outline-none transition focus:border-white/30" />
            </div>
            <div>
              <label className="mb-2 block text-xs font-medium uppercase tracking-[0.24em] text-white/48">Contact Number</label>
              <input type="tel" name="contactNumber" value={formData.contactNumber} onChange={handleInputChange} required placeholder="Contact Number" className="w-full rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/32 outline-none transition focus:border-white/30" />
            </div>
            <div>
              <label className="mb-2 block text-xs font-medium uppercase tracking-[0.24em] text-white/48">Email</label>
              <input type="email" name="email" value={formData.email} onChange={handleInputChange} required placeholder="Email" className="w-full rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/32 outline-none transition focus:border-white/30" />
            </div>
          </div>
        </div>

        <div>
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.28em] text-white/46">Job</p>
          <div className="space-y-5">
            <div>
              <label className="mb-2 block text-xs font-medium uppercase tracking-[0.24em] text-white/48">Specialist</label>
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-2">
                {specialistOptions.map((option: string) => {
                  const isSelected = specialists.includes(option);
                  return (
                    <label key={option} className={`flex cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3 text-sm transition ${isSelected ? 'border-white/30 bg-white/[0.08] text-white' : 'border-white/12 bg-white/[0.03] text-white/72 hover:border-white/22'}`}>
                      <input type="checkbox" checked={isSelected} onChange={() => toggleSpecialist(option)} className="h-4 w-4 accent-white" />
                      <span>{option}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div>
                <label className="mb-2 block text-xs font-medium uppercase tracking-[0.24em] text-white/48">Date</label>
                <input type="date" name="date" value={formData.date} onChange={handleInputChange} required className="w-full rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/32 outline-none transition focus:border-white/30" />
              </div>
              <div>
                <label className="mb-2 block text-xs font-medium uppercase tracking-[0.24em] text-white/48">Start Time</label>
                <input type="time" name="startTime" value={formData.startTime} onChange={handleInputChange} required className="w-full rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/32 outline-none transition focus:border-white/30" />
              </div>
              <div>
                <label className="mb-2 block text-xs font-medium uppercase tracking-[0.24em] text-white/48">End Time</label>
                <input type="time" name="endTime" value={formData.endTime} onChange={handleInputChange} required className="w-full rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/32 outline-none transition focus:border-white/30" />
              </div>
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between gap-3">
                <label className="block text-xs font-medium uppercase tracking-[0.24em] text-white/48">Address</label>
                <button type="button" onClick={addAddressField} disabled={addresses.length >= 5} className="inline-flex items-center justify-center font-medium transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2 text-xs text-white hover:bg-white/[0.1]">
                  <IconPlus className="mr-2 h-3.5 w-3.5" /> Add Address
                </button>
              </div>
              <div className="space-y-3">
                {addresses.map((addr, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="flex-1">
                      <input type="text" value={addr} onChange={(e) => handleAddressChange(index, e.target.value)} placeholder={`Address ${index + 1}`} required={index === 0} className="w-full rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/32 outline-none transition focus:border-white/30" />
                    </div>
                    <button type="button" onClick={() => removeAddress(index)} disabled={addresses.length <= 1} className="rounded-full border border-white/15 bg-white/[0.04] p-3 text-white hover:bg-white/[0.08] disabled:opacity-40">
                      <IconTrash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>
              <p className="mt-2 text-xs text-white/42">You can add up to 5 shoot locations.</p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="mb-2 block text-xs font-medium uppercase tracking-[0.24em] text-white/48">Contact On Day Name</label>
                <input type="text" name="contactOnDayName" value={formData.contactOnDayName} onChange={handleInputChange} required placeholder="Contact On Day Name" className="w-full rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/32 outline-none transition focus:border-white/30" />
              </div>
              <div>
                <label className="mb-2 block text-xs font-medium uppercase tracking-[0.24em] text-white/48">Contact On Day Number</label>
                <input type="tel" name="contactOnDayNumber" value={formData.contactOnDayNumber} onChange={handleInputChange} required placeholder="Contact On Day Number" className="w-full rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/32 outline-none transition focus:border-white/30" />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-medium uppercase tracking-[0.24em] text-white/48">Brief</label>
              <textarea name="brief" value={formData.brief} onChange={handleInputChange} rows={5} required placeholder="Tell us about the shoot, objectives, schedule, style and key details." className="w-full resize-none rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/32 outline-none transition focus:border-white/30"></textarea>
            </div>
            <div>
              <label className="mb-2 block text-xs font-medium uppercase tracking-[0.24em] text-white/48">Deliverables</label>
              <textarea name="deliverables" value={formData.deliverables} onChange={handleInputChange} rows={4} required placeholder="List the required deliverables, formats, edits and turnaround expectations." className="w-full resize-none rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/32 outline-none transition focus:border-white/30"></textarea>
            </div>
          </div>
        </div>

        <button type="submit" disabled={isSubmitting} className="inline-flex items-center justify-center font-medium transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 w-full rounded-full border border-white/15 bg-white py-6 text-base text-black hover:bg-white/90">
          {isSubmitting ? "Submitting..." : "Submit Enquiry"}
        </button>
        {submitted && <p className="text-sm text-white/70 mt-2 text-center">Your email app should open with this enquiry addressed to umair230332@gmail.com.</p>}
      </form>
    </div>
  );
};
