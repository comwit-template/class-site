"use client";
import { useMemo, useSyncExternalStore } from "react";

/** 찜한 클래스. 로그인하지 않아도 쓰도록 견본과 실제 모두 이 브라우저에만 남긴다. */
const KEY = "haru:saved:1";
/** 저장을 막은 브라우저나 미리보기 창에서는 이 탭이 열려 있는 동안만 기억한다. */
let unsaved: string | null = null;

function subscribe(onChange: () => void) {
  window.addEventListener("storage", onChange);
  window.addEventListener(KEY, onChange);
  return () => {
    window.removeEventListener("storage", onChange);
    window.removeEventListener(KEY, onChange);
  };
}
function raw() {
  try {
    return unsaved ?? localStorage.getItem(KEY);
  } catch {
    return unsaved;
  }
}
function parse(value: string | null): string[] {
  try {
    const ids: unknown = JSON.parse(value ?? "[]");
    return Array.isArray(ids)
      ? ids.filter((id): id is string => typeof id === "string")
      : [];
  } catch {
    // 깨진 값은 빈 목록으로 시작한다.
    return [];
  }
}

export function useSaved() {
  const value = useSyncExternalStore(subscribe, raw, () => null);
  const ids = useMemo(() => parse(value), [value]);
  return {
    ids,
    toggle(id: string) {
      const next = JSON.stringify(
        // 목록 조회가 한 번에 받는 수(100)에 맞춘다.
        (ids.includes(id) ? ids.filter((item) => item !== id) : [id, ...ids]).slice(0, 100),
      );
      try {
        localStorage.setItem(KEY, next);
        unsaved = null;
      } catch {
        unsaved = next;
      }
      window.dispatchEvent(new Event(KEY));
    },
  };
}
