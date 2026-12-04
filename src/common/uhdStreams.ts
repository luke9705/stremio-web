// Copyright (C) 2017-2026 Smart code 203358507

// Stream quality helpers. stremio-web does not parse stream quality, so the
// only signal is the text the addon puts in name/description (AIOStreams and
// Torrentio both put the resolution there).
const UHD_PATTERN = /\b(2160p?|1440p?|4k|2k|uhd|3840x2160|2560x1440)\b/i;

const matchesUhd = (value?: string | null): boolean =>
    typeof value === 'string' && value.length > 0 && UHD_PATTERN.test(value);

export const isUhdStream = (stream?: Stream | null): boolean =>
    stream ? matchesUhd(stream.name) || matchesUhd(stream.description) : false;

export const countUhdStreams = (streams: Stream[] = []): number =>
    streams.reduce((total, stream) => total + (isUhdStream(stream) ? 1 : 0), 0);
