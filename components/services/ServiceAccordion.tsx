'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, X } from '@phosphor-icons/react';
import type { Dictionary, Locale } from '@/content/dictionaries/types';
import type { Service } from '@/content/services';
import { AdaptiveImage } from '@/components/ui/AdaptiveImage';
import { ArtworkPlaceholder } from '@/components/ui/ArtworkPlaceholder';
import { EASE_OUT } from '@/lib/motion';
import { cn } from '@/lib/cn';

export function ServiceAccordion({
  services,
  locale,
  dictionary,
  defaultOpenId,
}: {
  services: Service[];
  locale: Locale;
  dictionary: Dictionary;
  defaultOpenId?: string;
}) {
  const [openId, setOpenId] = useState(defaultOpenId ?? services[0]?.id ?? '');

  return (
    <div className="mt-10">
      {services.map((service) => {
        const open = openId === service.id;
        const panelId = `panel-${service.id}`;
        return (
          <div key={service.id} className="border-b border-line">
            <h3>
              <button
                type="button"
                id={`trigger-${service.id}`}
                aria-expanded={open}
                aria-controls={open ? panelId : undefined}
                onClick={() => setOpenId(service.id)}
                className="flex w-full items-center justify-between gap-6 py-6 text-left"
              >
                <span className="font-display text-[clamp(1.75rem,4vw,3.25rem)] font-medium uppercase leading-none tracking-[-0.04em]">
                  {service.title[locale]}
                </span>
                {open ? (
                  <X aria-hidden="true" size={26} className="shrink-0" />
                ) : (
                  <ArrowUpRight aria-hidden="true" size={26} className="shrink-0" />
                )}
              </button>
            </h3>

            <AnimatePresence initial={false}>
              {open ? (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={`trigger-${service.id}`}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: EASE_OUT }}
                  className="overflow-hidden"
                >
                  <div className="grid gap-8 bg-panel-strong px-6 py-8 text-paper sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
                    <div>
                      <p className="max-w-[420px] text-sm leading-relaxed text-paper/90">
                        {service.description[locale]}
                      </p>
                      <p className="mt-6 text-[11px] uppercase tracking-[0.16em] text-paper/70">
                        {dictionary.services.hint}
                      </p>
                    </div>

                    <div className="relative mx-auto flex h-[280px] w-full max-w-[430px] items-center justify-center">
                      {service.images.map((src, index) => (
                        <div
                          key={src}
                          className="absolute h-[240px] w-[122px] overflow-hidden rounded-[18px] border border-white/20 shadow-[0_18px_40px_-18px_rgba(0,0,0,0.5)]"
                          style={{
                            transform: `translateX(${(index - 1) * 82}px) rotate(${(index - 1) * 8}deg)`,
                            zIndex: index === 1 ? 2 : 1,
                          }}
                        >
                          <AdaptiveImage
                            src={src}
                            alt=""
                            fill
                            sizes="136px"
                            className="object-cover"
                            fallback={
                              <ArtworkPlaceholder
                                label={`${service.title[locale]} ${index + 1}`}
                                accent={index === 0 ? 'sand' : index === 1 ? 'clay' : 'cocoa'}
                                className="absolute inset-0"
                              />
                            }
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
