"use client";

import { useSyncExternalStore } from "react";

const nista = () => () => {};
/** false na serveru i u prvom renderu, true posle hidratacije (da korpa iz localStorage ne trepne kao prazna). */
export const useHidratisano = () => useSyncExternalStore(nista, () => true, () => false);
