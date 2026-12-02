"use client";

import { useState, useSyncExternalStore } from "react";

const NAME = "ALDO LIM SAPUTRA";
const WORDS = NAME.split(" ");

type Byte = { char: string; offset: number; order: number };

const rows: Byte[][] = (() => {
  let offset = 0;
  let order = 0;
  return WORDS.map((word) => {
    const row = Array.from(word).map((char, index) => ({ char, offset: offset + index, order: order++ }));
    offset += word.length + 1;
    return row;
  });
})();

const hex = (value: number, width = 2) => value.toString(16).toUpperCase().padStart(width, "0");

function subscribeToBoot(onChange: () => void) {
  window.addEventListener("boot-complete", onChange);
  return () => window.removeEventListener("boot-complete", onChange);
}
const isBooted = () => document.documentElement.dataset.booted === "true";
const isBootedOnServer = () => false;

export function HexHero() {
  const [active, setActive] = useState<Byte | null>(null);
  const live = useSyncExternalStore(subscribeToBoot, isBooted, isBootedOnServer);

  const code = active ? active.char.charCodeAt(0) : null;

  return (
    <div className={`hex-hero${live ? " is-live" : ""}`} onPointerLeave={() => setActive(null)}>
      <h1 className="hex-sr">Aldo Lim Saputra</h1>
      <div className="hex-grid" aria-hidden="true">
        <div className="hex-head">
          <span>Offset</span>
          <span>Bytes</span>
          <span>Text</span>
        </div>
        {rows.map((row) => (
          <div className="hex-row" key={row[0].offset}>
            <span className="hex-offset">{`0x${hex(row[0].offset, 4)}`}</span>
            <span className="hex-bytes">
              {row.map((byte) => (
                <span
                  key={byte.offset}
                  className={`hex-byte${active?.offset === byte.offset ? " is-active" : ""}`}
                  style={{ "--i": byte.order } as React.CSSProperties}
                  onPointerEnter={() => setActive(byte)}
                  onClick={() => setActive(byte)}
                >
                  {hex(byte.char.charCodeAt(0))}
                </span>
              ))}
            </span>
            <span className="hex-ascii">
              {row.map((byte) => (
                <span
                  key={byte.offset}
                  className={`hex-char${active?.offset === byte.offset ? " is-active" : ""}`}
                  style={{ "--i": byte.order } as React.CSSProperties}
                  onPointerEnter={() => setActive(byte)}
                  onClick={() => setActive(byte)}
                >
                  {byte.char}
                </span>
              ))}
            </span>
          </div>
        ))}
      </div>
      <div className="hex-status">
        <span>Cyber Security student, Asia Pacific University</span>
        <span>CTF player: reverse engineering, forensics, OSINT</span>
        <span>Malaysia / Indonesia</span>
        <span className="hex-inspect" aria-hidden="true">
          {active && code !== null ? (
            <>
              <b>{`0x${hex(active.offset, 4)}`}</b>
              <b>{hex(code)}</b>
              <b>{code.toString(2).padStart(8, "0")}</b>
              <b>{`'${active.char}'`}</b>
            </>
          ) : (
            <em>Hover or tap a letter to inspect its byte</em>
          )}
        </span>
      </div>
    </div>
  );
}
