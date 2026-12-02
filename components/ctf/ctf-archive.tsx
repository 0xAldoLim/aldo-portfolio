"use client";

import { useState } from "react";
import { ctfResults } from "@/data/ctf";

const filters = ["All", "Jeopardy", "Attack and Defense", "International", "APU"] as const;

function rankOf(result: string) {
  if (/^MVP/i.test(result)) return { prefix: "", value: "MVP", suffix: "" };
  const top = result.match(/^Top\s+(\d+)/i);
  if (top) return { prefix: "Top", value: top[1], suffix: "" };
  const place = result.match(/^(\d+)(st|nd|rd|th)/i);
  if (place) return { prefix: "", value: place[1], suffix: place[2] };
  return { prefix: "", value: result, suffix: "" };
}

export function CtfArchive({ compact = false }: { compact?: boolean }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const items = (compact ? ctfResults.filter((item) => item.featured) : ctfResults).filter((item) => {
    if (filter === "All") return true;
    if (filter === "International" || filter === "APU") return item.scope === filter;
    return item.type === filter;
  });

  return (
    <>
      {!compact ? (
        <div className="filters" role="group" aria-label="Filter CTF results">
          {filters.map((item) => (
            <button key={item} type="button" className="filter" aria-pressed={filter === item} onClick={() => setFilter(item)}>{item}</button>
          ))}
        </div>
      ) : null}
      <ol className="board">
        {items.map((item) => {
          const rank = rankOf(item.result);
          return (
            <li className="board-row" key={item.event} tabIndex={0}>
              <span className="board-rank" aria-hidden="true">
                {rank.prefix ? <small>{rank.prefix}</small> : null}
                <span>{rank.value}</span>
                {rank.suffix ? <small>{rank.suffix}</small> : null}
              </span>
              <span className="board-event">
                <strong>{item.shortEvent}</strong>
                <small>{[item.team ? `Team ${item.team}` : null, item.organization, item.representation, item.detail].filter(Boolean).join(", ")}</small>
              </span>
              <span className="board-result">{item.result}</span>
              <span className="board-meta"><span>{item.type}</span><span>{item.year}</span></span>
            </li>
          );
        })}
      </ol>
      {!items.length ? <p className="empty-state">No results match this filter.</p> : null}
    </>
  );
}
