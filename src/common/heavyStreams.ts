// Copyright (C) 2017-2026 Smart code 203358507

// Stream quality helpers. stremio-web does not parse stream quality, so the
// only signal is the text the addon puts in name/description (AIOStreams and
// Torrentio both put the resolution and the codec there).
const UHD_PATTERN = /\b(2160p?|1440p?|4k|2k|uhd|3840x2160|2560x1440)\b/i;

// Browsers rarely hardware-decode HEVC, so 1080p x265 can stutter where a
// 20 Mbps 1080p H.264 plays fine.
const HEVC_PATTERN = /\b(h\.?265|x265|hevc)\b/i;

const matches = (pattern: RegExp, value?: string | null): boolean =>
    typeof value === 'string' && value.length > 0 && pattern.test(value);

export const isHeavyStream = (stream?: Stream | null): boolean => {
    if (!stream) {
        return false;
    }

    const text = [stream.name, stream.description];
    return text.some((value) => matches(UHD_PATTERN, value) || matches(HEVC_PATTERN, value));
};

export const countHeavyStreams = (streams: Stream[] = []): number =>
    streams.reduce((total, stream) => total + (isHeavyStream(stream) ? 1 : 0), 0);
