import React, { useRef } from 'react';
import { X, Upload, RotateCcw, Image as ImageIcon, Link2 } from 'lucide-react';
import {
  ContactDetails,
  DEFAULT_CONTACT,
  DEFAULT_IMAGES,
  IMAGE_SLOTS_META,
  ImageSlotKey,
} from '../data/portfolioData';

interface CustomizeStudioDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  images: Record<ImageSlotKey, string>;
  onUpdateImage: (key: ImageSlotKey, newUrl: string) => void;
  onResetAllImages: () => void;
  contact: ContactDetails;
  onUpdateContact: (updated: ContactDetails) => void;
}

export const CustomizeStudioDrawer: React.FC<CustomizeStudioDrawerProps> = ({
  isOpen,
  onClose,
  images,
  onUpdateImage,
  onResetAllImages,
  contact,
  onUpdateContact,
}) => {
  const fileInputsRef = useRef<Record<string, HTMLInputElement | null>>({});

  if (!isOpen) return null;

  const handleFileUpload = (key: ImageSlotKey, e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUpdateImage(key, reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-md">
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <aside className="relative z-10 w-full max-w-lg h-full overflow-y-auto bg-[var(--bg-card-solid)] text-[var(--text-primary)] border-l border-[var(--border-strong)] shadow-2xl p-6 sm:p-8 flex flex-col">
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[var(--border-subtle)]">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[var(--accent-gold)]">
              Portfolio Studio
            </span>
            <h3 className="mt-1 font-serif text-2xl sm:text-3xl font-semibold text-[var(--text-primary)]">
              Customize Photos &amp; Links
            </h3>
            <p className="mt-1 text-xs text-[var(--text-secondary)] leading-relaxed">
              Upload your own photos for any section or update your LinkedIn, Email, and WhatsApp. Changes save automatically in your browser.
            </p>
          </div>
          <button
            onClick={onClose}
            aria-label="Close studio panel"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-primary)] hover:bg-[var(--accent-gold)] hover:text-[#0B0A09] transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Contact Details Editor */}
        <div className="mt-6">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-primary)]">
              <Link2 className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
              Contact Information
            </div>
            <button
              type="button"
              onClick={() => onUpdateContact(DEFAULT_CONTACT)}
              className="text-[11px] text-[var(--text-muted)] hover:text-[var(--accent-gold)] underline cursor-pointer"
            >
              Reset Contact
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[var(--bg-secondary)] p-4 rounded-2xl border border-[var(--border-subtle)]">
            <div>
              <label className="block text-[11px] font-medium text-[var(--text-secondary)] mb-1">
                Location
              </label>
              <input
                type="text"
                value={contact.location}
                onChange={(e) => onUpdateContact({ ...contact, location: e.target.value })}
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-xs text-[var(--text-primary)] focus:border-[var(--accent-gold)] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] font-medium text-[var(--text-secondary)] mb-1">
                Email Address
              </label>
              <input
                type="text"
                value={contact.email}
                placeholder="saba@example.com"
                onChange={(e) => onUpdateContact({ ...contact, email: e.target.value })}
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-xs text-[var(--text-primary)] focus:border-[var(--accent-gold)] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] font-medium text-[var(--text-secondary)] mb-1">
                LinkedIn URL / Handle
              </label>
              <input
                type="text"
                value={contact.linkedin}
                placeholder="linkedin.com/in/sabashah"
                onChange={(e) => onUpdateContact({ ...contact, linkedin: e.target.value })}
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-xs text-[var(--text-primary)] focus:border-[var(--accent-gold)] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[11px] font-medium text-[var(--text-secondary)] mb-1">
                WhatsApp Number
              </label>
              <input
                type="text"
                value={contact.whatsapp}
                placeholder="+92 300 0000000"
                onChange={(e) => onUpdateContact({ ...contact, whatsapp: e.target.value })}
                className="w-full rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-primary)] px-3 py-2 text-xs text-[var(--text-primary)] focus:border-[var(--accent-gold)] focus:outline-none"
              />
            </div>
          </div>
        </div>

        {/* Image Slots */}
        <div className="mt-7 flex-1">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-[var(--text-primary)]">
              <ImageIcon className="h-3.5 w-3.5 text-[var(--accent-gold)]" />
              Portfolio Image Slots ({IMAGE_SLOTS_META.length})
            </div>
            <button
              type="button"
              onClick={onResetAllImages}
              className="inline-flex items-center gap-1 text-[11px] font-medium text-[var(--accent-gold)] hover:underline cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
              Restore Defaults
            </button>
          </div>

          <div className="space-y-3">
            {IMAGE_SLOTS_META.map((slot) => {
              const currentSrc = images[slot.key];
              const isCustom = currentSrc !== DEFAULT_IMAGES[slot.key];
              return (
                <div
                  key={slot.key}
                  className="flex items-center gap-3.5 rounded-2xl bg-[var(--bg-secondary)] border border-[var(--border-subtle)] p-3"
                >
                  <img
                    src={currentSrc}
                    alt={slot.label}
                    className="h-16 w-16 rounded-xl object-cover border border-[var(--border-subtle)] shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                        {slot.section}
                      </span>
                      {isCustom && (
                        <span className="rounded-full bg-[var(--bg-pill)] border border-[var(--border-strong)] px-2 py-0.5 text-[10px] font-medium text-[var(--accent-gold)]">
                          Custom
                        </span>
                      )}
                    </div>
                    <p className="text-xs font-semibold text-[var(--text-primary)] truncate mt-0.5">
                      {slot.label}
                    </p>
                    <p className="text-[11px] text-[var(--text-muted)]">{slot.aspectHint}</p>
                  </div>

                  <div className="flex items-center gap-1.5 shrink-0">
                    <input
                      ref={(el) => {
                        fileInputsRef.current[slot.key] = el;
                      }}
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileUpload(slot.key, e)}
                      className="hidden"
                    />
                    <button
                      type="button"
                      onClick={() => fileInputsRef.current[slot.key]?.click()}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent-gold)] px-3 py-2 text-[11px] font-semibold text-[#0B0A09] hover:opacity-90 transition-opacity cursor-pointer"
                    >
                      <Upload className="h-3 w-3" />
                      Upload
                    </button>
                    {isCustom && (
                      <button
                        type="button"
                        title="Reset this image"
                        onClick={() => onUpdateImage(slot.key, DEFAULT_IMAGES[slot.key])}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </aside>
    </div>
  );
};
