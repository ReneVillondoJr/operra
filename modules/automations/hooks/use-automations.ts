"use client";

import { useEffect, useState } from "react";
import { initialAutomations } from "../data/automations";
import type { Automation } from "../schema";

const storageKeyPrefix = "operra-automations:";

export function useAutomations(organizationSlug: string) {
  const [automations, setAutomations] = useState<Automation[]>(initialAutomations);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(`${storageKeyPrefix}${organizationSlug}`);
      if (stored) {
        const parsed: unknown = JSON.parse(stored);
        if (Array.isArray(parsed)) setAutomations(parsed as Automation[]);
      }
    } catch (error) {
      console.error("Could not load saved automations.", error);
    } finally {
      setIsReady(true);
    }
  }, [organizationSlug]);

  function saveAutomation(automation: Automation) {
    const next = [automation, ...automations];
    try {
      window.localStorage.setItem(`${storageKeyPrefix}${organizationSlug}`, JSON.stringify(next));
      setAutomations(next);
    } catch (error) {
      console.error("Could not save the automation.", error);
      throw error;
    }
  }

  function toggleAutomation(id: string) {
    setAutomations((current) => {
      const next: Automation[] = current.map((automation) =>
        automation.id === id
          ? { ...automation, status: automation.status === "Active" ? "Paused" : "Active" }
          : automation,
      );
      try {
        window.localStorage.setItem(`${storageKeyPrefix}${organizationSlug}`, JSON.stringify(next));
      } catch (error) {
        console.error("Could not update the automation.", error);
      }
      return next;
    });
  }

  return { automations, isReady, saveAutomation, toggleAutomation };
}
