'use client';
import { useState, useEffect } from 'react';
import { ET } from './UI';
import { IconPlus, IconTrash2 } from './Icons';
import { getSpecialistOptions } from '../lib/wordpress';

export default function ContactForm() {
  const [specialists, setSpecialists] = useState<string[]>([]);
  const [selectedSpecialists, setSelectedSpecialists] = useState(new Set<string>());
  const [addresses, setAddresses] = useState([""]);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    getSpecialistOptions().then(setSpecialists);
  }, []);

  const toggleSpecialist = (option: string) => {
    const newSet = new Set(selectedSpecialists);
    if (newSet.has(option)) newSet.delete(option);
    else newSet.add(option);
    setSelectedSpecialists(newSet);
  };

  const updateAddress = (index: number, val: string) => {
    const newAddresses = [...addresses];
    newAddresses[index] = val;
    setAddresses(newAddresses);
  };

  const addAddressField = () => {
    if (addresses.length < 5) setAddresses([...addresses, ""]);
  };

  const removeAddress = (index: number) => {
    if (addresses.length > 1) {
      setAddresses(addresses.filter((_, i) => i !== index));
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd.entries()) as Record<string, string>;
    
    const cleanedAddresses = addresses.map(item => item.trim()).filter(Boolean);
    const subject = `New Enquiry - ${data.firstName || "Client"} ${data.lastName || ""}`.trim();
    
    const bodyLines = [
      "New website enquiry\n",
      "CLIENT",
      `First Name: ${data.firstName}`,
      `Last Name: ${data.lastName}`,
      `Contact Number: ${data.contactNumber}`,
      `Email: ${data.email}\n`,
      "JOB",
      `Specialist: ${selectedSpecialists.size ? Array.from(selectedSpecialists).join(", ") : "Not specified"}`,
      `Date: ${data.date || "Not specified"}`,
      `Times: ${data.startTime || "-"} to ${data.endTime || "-"}`,
      `Addresses: ${cleanedAddresses.length ? cleanedAddresses.join(" | ") : "Not specified"}`,
      `Contact On Day Name: ${data.contactOnDayName}`,
      `Contact On Day Number: ${data.contactOnDayNumber}\n`,
      "BRIEF",
      data.brief || "Not specified",
      "\nDELIVERABLES",
      data.deliverables || "Not specified"
    ];

    const body = bodyLines.join("\n");
    window.location.href = `mailto:Contact@australiancinematography.com.au?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setShowSuccess(true);
  };

  return (
    <div className="rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] p-8 md:p-10">
      <ET tag="p" className="text-sm uppercase tracking-[0.35em] text-white/42">Enquiry Form</ET>
      <ET tag="h2" className="mt-4 text-3xl font-semibold tracking-tight md:text-4xl">Tell us what you need.</ET>
      <ET tag="p" className="mt-4 text-sm leading-7 text-white/62">Fill out the brief below with your preferred crew, timings, locations and deliverables.</ET>

      <form onSubmit={handleSubmit} className="mt-8 space-y-8">
        <div>
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.28em] text-white/46">Client</p>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className="mb-2 block text-xs font-medium uppercase tracking-[0.24em] text-white/48">First Name</label>
              <input type="text" name="firstName" required placeholder="First Name" className="w-full rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/32 outline-none transition focus:border-white/30" />
            </div>
            <div>
              <label className="mb-2 block text-xs font-medium uppercase tracking-[0.24em] text-white/48">Last Name</label>
              <input type="text" name="lastName" required placeholder="Last Name" className="w-full rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/32 outline-none transition focus:border-white/30" />
            </div>
            <div>
              <label className="mb-2 block text-xs font-medium uppercase tracking-[0.24em] text-white/48">Contact Number</label>
              <input type="tel" name="contactNumber" required placeholder="Contact Number" className="w-full rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/32 outline-none transition focus:border-white/30" />
            </div>
            <div>
              <label className="mb-2 block text-xs font-medium uppercase tracking-[0.24em] text-white/48">Email</label>
              <input type="email" name="email" required placeholder="Email" className="w-full rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/32 outline-none transition focus:border-white/30" />
            </div>
          </div>
        </div>

        <div>
          <p className="mb-5 text-xs font-medium uppercase tracking-[0.28em] text-white/46">Job</p>
          <div className="space-y-5">
            <div>
              <label className="mb-2 block text-xs font-medium uppercase tracking-[0.24em] text-white/48">Specialist</label>
              <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-2">
                {specialists.map(option => {
                  const isChecked = selectedSpecialists.has(option);
                  return (
                    <label key={option} className={`flex cursor-pointer items-center gap-3 rounded-2xl border px-4 py-3 text-sm transition ${isChecked ? 'border-white/30 bg-white/[0.08] text-white' : 'border-white/12 bg-white/[0.03] text-white/72 hover:border-white/22'}`}>
                      <input type="checkbox" checked={isChecked} onChange={() => toggleSpecialist(option)} className="h-4 w-4 accent-white" />
                      <span>{option}</span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
              <div>
                <label className="mb-2 block text-xs font-medium uppercase tracking-[0.24em] text-white/48">Date</label>
                <input type="date" name="date" required className="w-full rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/32 outline-none transition focus:border-white/30" />
              </div>
              <div>
                <label className="mb-2 block text-xs font-medium uppercase tracking-[0.24em] text-white/48">Start Time</label>
                <input type="time" name="startTime" required className="w-full rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/32 outline-none transition focus:border-white/30" />
              </div>
              <div>
                <label className="mb-2 block text-xs font-medium uppercase tracking-[0.24em] text-white/48">End Time</label>
                <input type="time" name="endTime" required className="w-full rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/32 outline-none transition focus:border-white/30" />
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
                {addresses.map((addr, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="flex-1">
                      <input type="text" value={addr} onChange={(e) => updateAddress(i, e.target.value)} placeholder={`Address ${i + 1}`} required={i === 0} className="w-full rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/32 outline-none transition focus:border-white/30" />
                    </div>
                    <button type="button" onClick={() => removeAddress(i)} disabled={addresses.length <= 1} className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-3 text-white hover:bg-white/[0.08] disabled:opacity-40">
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
                <input type="text" name="contactOnDayName" required placeholder="Contact On Day Name" className="w-full rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/32 outline-none transition focus:border-white/30" />
              </div>
              <div>
                <label className="mb-2 block text-xs font-medium uppercase tracking-[0.24em] text-white/48">Contact On Day Number</label>
                <input type="tel" name="contactOnDayNumber" required placeholder="Contact On Day Number" className="w-full rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/32 outline-none transition focus:border-white/30" />
              </div>
            </div>

            <div>
              <label className="mb-2 block text-xs font-medium uppercase tracking-[0.24em] text-white/48">Brief</label>
              <textarea name="brief" rows="5" required placeholder="Tell us about the shoot, objectives, schedule, style and key details." className="w-full resize-none rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/32 outline-none transition focus:border-white/30"></textarea>
            </div>
            <div>
              <label className="mb-2 block text-xs font-medium uppercase tracking-[0.24em] text-white/48">Deliverables</label>
              <textarea name="deliverables" rows="4" required placeholder="List the required deliverables, formats, edits and turnaround expectations." className="w-full resize-none rounded-2xl border border-white/12 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/32 outline-none transition focus:border-white/30"></textarea>
            </div>
          </div>
        </div>

        <button type="submit" className="inline-flex items-center justify-center font-medium transition-colors focus-visible:outline-none disabled:pointer-events-none disabled:opacity-50 w-full rounded-full border border-white/15 bg-white py-6 text-base text-black hover:bg-white/90">
          Submit Enquiry
        </button>
        {showSuccess && <p className="text-sm text-white/70 mt-2">Your email app should open with this enquiry addressed to Contact@australiancinematography.com.au.</p>}
      </form>
    </div>
  );
}