// Copyright (C) 2017-2026 Smart code 203358507

import { useMemo } from 'react';
import useModelState from 'stremio/common/useModelState';
import { countHeavyStreams, isHeavyStream } from 'stremio/common/heavyStreams';

type StreamGroup = {
    addon: Addon,
    name: string,
    streams: Stream[],
};

type StreamsByAddon = {
    groups: StreamGroup[],
    loadingCount: number,
    total: number,
    hiddenCount: number,
};

type StreamsByAddonOptions = {
    // Drop 4K/1440p and HEVC streams from the list (mobile devices).
    hideHeavy?: boolean,
};

const mapTitles = (ctx: Ctx) => ({
    titles: ctx.contentSettings
        .filter(({ group, title }) => group === 'Streams' && typeof title === 'string' && title.length > 0)
        .map(({ addon, title }) => ({ transportUrl: addon.transportUrl, title: title as string })),
});

const useStreamsByAddon = (streams: MetaDetails['streams'], { hideHeavy = false }: StreamsByAddonOptions = {}): StreamsByAddon => {
    const { titles } = useModelState({ model: 'ctx', action: null, map: mapTitles }) as ReturnType<typeof mapTitles>;
    return useMemo(() => {
        const groups: StreamGroup[] = [];
        let loadingCount = 0;
        let total = 0;
        let hiddenCount = 0;
        streams.forEach(({ addon, content }) => {
            if (content.type === 'Loading') {
                loadingCount++;
            } else if (content.type === 'Ready' && content.content.length > 0) {
                const name = titles.find(({ transportUrl }) => transportUrl === addon.transportUrl)?.title ?? addon.manifest.name;
                const readyStreams = content.content as Stream[];
                hiddenCount += countHeavyStreams(readyStreams);
                const streams = hideHeavy ? readyStreams.filter((stream) => !isHeavyStream(stream)) : readyStreams;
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
            hiddenCount,
        };
    }, [streams, titles, hideHeavy]);
};

export type { StreamGroup };
export default useStreamsByAddon;
