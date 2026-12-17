"use client";

import { useEffect, useState } from "react";
import { initialAssistants } from "../data/assistants";
import type { AssistantConfiguration } from "../schema";

const storageKeyPrefix = "operra-ai-assistants:";

export function useAssistants(organizationSlug: string) {
  const [assistants, setAssistants] = useState<AssistantConfiguration[]>(initialAssistants);
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    queueMicrotask(() => {
      try {
        const stored = window.localStorage.getItem(`${storageKeyPrefix}${organizationSlug}`);
        if (stored) {
          const parsed: unknown = JSON.parse(stored);
          if (Array.isArray(parsed)) setAssistants(parsed as AssistantConfiguration[]);
        }
      } catch (error) {
        console.error("Could not load saved assistants.", error);
      } finally {
        setIsReady(true);
      }
    });
  }, [organizationSlug]);

  function saveAssistant(assistant: AssistantConfiguration) {
    const next = [assistant, ...assistants];
    try {
      window.localStorage.setItem(`${storageKeyPrefix}${organizationSlug}`, JSON.stringify(next));
      setAssistants(next);
    } catch (error) {
      console.error("Could not save the assistant.", error);
      throw error;
    }
  }

  function toggleAssistant(id: string) {
    setAssistants((current) => {
      const next: AssistantConfiguration[] = current.map((assistant) =>
        assistant.id === id
          ? { ...assistant, status: assistant.status === "Active" ? "Draft" : "Active" }
          : assistant,
      );
      try {
        window.localStorage.setItem(`${storageKeyPrefix}${organizationSlug}`, JSON.stringify(next));
      } catch (error) {
        console.error("Could not update the assistant.", error);
      }
      return next;
    });
  }

  return { assistants, isReady, saveAssistant, toggleAssistant };
}
