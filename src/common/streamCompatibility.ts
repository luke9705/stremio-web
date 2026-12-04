// Copyright (C) 2017-2026 Smart code 203358507

// Rough direct-play prediction from the text the addon puts in the stream.
// It is a hint for the user, not a guarantee: only the player knows for sure.
type Compatibility = 'direct' | 'transcode' | 'unknown';

const HEVC = /\b(h\.?265|x265|hevc)\b/i;
const H264 = /\b(h\.?264|x264|avc)\b/i;
const BAD_AUDIO = /\b(ddp[\d.]*|e-?ac-?3|ac-?3|dts([-_ ]?hd)?|truehd|atmos|flac|opus|pcm)\b/i;
const GOOD_AUDIO = /\b(aac([-_ ]?lc)?|mp3)\b/i;

const text = (stream?: Stream | null): string =>
    stream ? `${stream.name ?? ''} ${stream.description ?? ''}` : '';

export const streamCompatibility = (stream?: Stream | null): Compatibility => {
    const value = text(stream);

    if (value.length === 0) {
        return 'unknown';
    }

    if (HEVC.test(value)) {
        return 'transcode';
    }

    const isH264 = H264.test(value);
    const hasBadAudio = BAD_AUDIO.test(value);
    const hasGoodAudio = GOOD_AUDIO.test(value);

    if (isH264 && !hasBadAudio) {
        return 'direct';
    }

    if (isH264 && hasBadAudio && hasGoodAudio) {
        // Several audio tracks: the player can usually pick the AAC one.
        return 'unknown';
    }

    if (hasBadAudio) {
        return 'transcode';
    }

    return 'unknown';
};

const RANK: Record<Compatibility, number> = { direct: 0, unknown: 1, transcode: 2 };

export const sortByCompatibility = (streams: Stream[]): Stream[] =>
    streams
        .map((stream, index) => ({ stream, index, rank: RANK[streamCompatibility(stream)] }))
        .sort((a, b) => a.rank - b.rank || a.index - b.index)
        .map(({ stream }) => stream);
