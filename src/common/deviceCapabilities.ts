// Copyright (C) 2017-2026 Smart code 203358507

// What this browser/device can actually play, used to decide which streams are
// worth showing. The modern path asks the platform (mediaCapabilities); the
// fallback is screen size + codec support for browsers without it.
const HEVC_TYPES = [
    'video/mp4; codecs="hvc1.1.6.L120.B0"',
    'video/mp4; codecs="hev1.1.6.L120.B0"',
];
const H264_TYPE = 'video/mp4; codecs="avc1.640033"';
const PHILIPS_TITAN_UA = /OMI\/4\.24|TV_NT72690_2024|32PHS6009\/12/i;
const isPhilipsTitan = (): boolean =>
    typeof navigator !== 'undefined' && PHILIPS_TITAN_UA.test(navigator.userAgent || '');

// Bitrates chosen to represent a typical stream at each resolution.
const PROBES = {
    uhd: { width: 3840, height: 2160, bitrate: 25000000 },
    qhd: { width: 2560, height: 1440, bitrate: 12000000 },
    hdHevc: { width: 1920, height: 1080, bitrate: 8000000 },
};

export type DeviceCapabilities = {
    // Can the device play 2160p/1440p H.264 smoothly?
    uhd: boolean;
    // Can the device decode HEVC at all?
    hevc: boolean;
    // true when the answer came from mediaCapabilities, false when guessed
    measured: boolean;
};

let hevcSupport: boolean | null = null;

export const supportsHevc = (): boolean => {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
        return true;
    }

    if (isPhilipsTitan()) {
        return false;
    }

    if (hevcSupport !== null) {
        return hevcSupport;
    }

    try {
        const mediaSource = (window as Window & { MediaSource?: typeof MediaSource }).MediaSource;
        const probe = document.createElement('video');
        hevcSupport = typeof mediaSource?.isTypeSupported === 'function' ?
            HEVC_TYPES.some((type) => mediaSource.isTypeSupported(type))
            :
            HEVC_TYPES.some((type) => probe.canPlayType(type) !== '');
    } catch {
        hevcSupport = false;
    }

    return hevcSupport;
};

// True when the physical screen cannot show 2160p anyway (old TVs, laptops,
// sticks): a 4K stream only costs CPU there.
export const isSmallDisplay = (): boolean => {
    if (typeof window === 'undefined' || !window.screen) {
        return false;
    }

    const longest = Math.max(window.screen.width || 0, window.screen.height || 0);
    return longest > 0 && longest < 2560;
};

const guessCapabilities = (): DeviceCapabilities => ({
    uhd: !isSmallDisplay(),
    hevc: supportsHevc(),
    measured: false,
});

type DecodingInfo = { supported?: boolean, smooth?: boolean };

export const probeCapabilities = async (): Promise<DeviceCapabilities> => {
    if (isPhilipsTitan()) {
        return { uhd: false, hevc: false, measured: false };
    }

    const fallback = guessCapabilities();
    const mediaCapabilities = (navigator as Navigator & {
        mediaCapabilities?: { decodingInfo?: (config: unknown) => Promise<DecodingInfo> };
    })?.mediaCapabilities;
    if (typeof mediaCapabilities?.decodingInfo !== 'function') {
        return fallback;
    }

    const decodingInfo = mediaCapabilities.decodingInfo.bind(mediaCapabilities);

    const ask = async (contentType: string, probe: { width: number, height: number, bitrate: number }): Promise<boolean | null> => {
        try {
            const result = await decodingInfo({
                type: 'file',
                video: {
                    contentType,
                    width: probe.width,
                    height: probe.height,
                    bitrate: probe.bitrate,
                    framerate: 30,
                },
            });
            return result.supported === true && result.smooth !== false;
        } catch {
            return null;
        }
    };

    const [uhd, qhd, hevc] = await Promise.all([
        ask(H264_TYPE, PROBES.uhd),
        ask(H264_TYPE, PROBES.qhd),
        ask(HEVC_TYPES[0], PROBES.hdHevc),
    ]);

    const measured = uhd !== null || qhd !== null || hevc !== null;

    return {
        uhd: uhd ?? qhd ?? fallback.uhd,
        hevc: hevc ?? fallback.hevc,
        measured,
    };
};
