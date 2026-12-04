// Copyright (C) 2017-2026 Smart code 203358507

// Detects a phone/tablet browser. Used to adapt the stream list on small
// touch devices (see heavyStreams.ts).
const MOBILE_UA = /android|iphone|ipod|ipad|iemobile|opera mini|windows phone|mobile|silk|kindle/i;

const isMobileDevice = (): boolean => {
    if (typeof navigator === 'undefined' || typeof window === 'undefined') {
        return false;
    }

    const userAgent = navigator.userAgent || '';

    if (MOBILE_UA.test(userAgent)) {
        return true;
    }

    // iPadOS reports a desktop Safari UA; multi-touch is the reliable hint.
    if (/macintosh/i.test(userAgent) && (navigator.maxTouchPoints ?? 0) > 1) {
        return true;
    }

    if (typeof window.matchMedia === 'function') {
        return window.matchMedia('(max-width: 1024px) and (pointer: coarse)').matches;
    }

    return false;
};

export default isMobileDevice;
