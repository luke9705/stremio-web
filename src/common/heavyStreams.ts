// Copyright (C) 2017-2026 Smart code 203358507

// Stream quality/codec hints. stremio-web does not parse stream quality, so
// the only signal is the text the addon puts in name/description (AIOStreams
// and Torrentio both put the resolution and the codec there).
const UHD_PATTERN = /\b(2160p?|1440p?|4k|2k|uhd|3840x2160|2560x1440)\b/i;

// Browsers rarely hardware-decode HEVC, so 1080p x265 can stutter where a
// 1080p H.264 plays fine.
const HEVC_PATTERN = /\b(h\.?265|x265|hevc)\b/i;

const text = (stream?: Stream | null): string =>
    stream ? `${stream.name ?? ''} ${stream.description ?? ''}` : '';

const matches = (pattern: RegExp, value?: string | null): boolean =>
    typeof value === 'string' && value.length > 0 && pattern.test(value);

export const isUhdStream = (stream?: Stream | null): boolean =>
    matches(UHD_PATTERN, text(stream));

export const isHevcStream = (stream?: Stream | null): boolean =>
    matches(HEVC_PATTERN, text(stream));

export const isHeavyStream = (stream?: Stream | null): boolean =>
    isUhdStream(stream) || isHevcStream(stream);

export const countStreams = (streams: Stream[] = [], test: (stream: Stream) => boolean): number =>
    streams.reduce((total, stream) => total + (test(stream) ? 1 : 0), 0);
