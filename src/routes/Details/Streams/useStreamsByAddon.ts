// Copyright (C) 2017-2026 Smart code 203358507

import { useMemo } from 'react';
import useModelState from 'stremio/common/useModelState';
import { countUhdStreams, isUhdStream } from 'stremio/common/uhdStreams';

type StreamGroup = {
    addon: Addon,
    name: string,
    streams: Stream[],
};

type StreamsByAddon = {
    groups: StreamGroup[],
    loadingCount: number,
    total: number,
    uhdCount: number,
};

type StreamsByAddonOptions = {
    // Drop 2160p/4K streams from the list (mobile devices).
    hideUhd?: boolean,
};

const mapTitles = (ctx: Ctx) => ({
    titles: ctx.contentSettings
        .filter(({ group, title }) => group === 'Streams' && typeof title === 'string' && title.length > 0)
        .map(({ addon, title }) => ({ transportUrl: addon.transportUrl, title: title as string })),
});

const useStreamsByAddon = (streams: MetaDetails['streams'], { hideUhd = false }: StreamsByAddonOptions = {}): StreamsByAddon => {
    const { titles } = useModelState({ model: 'ctx', action: null, map: mapTitles }) as ReturnType<typeof mapTitles>;
    return useMemo(() => {
        const groups: StreamGroup[] = [];
        let loadingCount = 0;
        let total = 0;
        let uhdCount = 0;
        streams.forEach(({ addon, content }) => {
            if (content.type === 'Loading') {
                loadingCount++;
            } else if (content.type === 'Ready' && content.content.length > 0) {
                const name = titles.find(({ transportUrl }) => transportUrl === addon.transportUrl)?.title ?? addon.manifest.name;
                const readyStreams = content.content as Stream[];
                uhdCount += countUhdStreams(readyStreams);
                const streams = hideUhd ? readyStreams.filter((stream) => !isUhdStream(stream)) : readyStreams;
                if (streams.length > 0) {
                    groups.push({ addon, name, streams });
                    total += streams.length;
                }
            }
        });

        return {
            groups,
            loadingCount,
            total,
            uhdCount,
        };
    }, [streams, titles, hideUhd]);
};

export type { StreamGroup };
export default useStreamsByAddon;
