"use client";
import { useState } from "react";
import Image from "next/image";

export default function Portrait({
  src,
  name,
  size = 44,
}: {
  src: string;
  name: string;
  size?: number;
}) {
  const [failed, setFailed] = useState(false);
  return (
    <span className="portrait" style={{ width: size, height: size }}>
      {failed ? (
        <span>{name.slice(0, 2)}</span>
      ) : (
        <Image
          src={src}
          alt={name}
          width={size}
          height={size}
          unoptimized
          onError={() => setFailed(true)}
        />
      )}
    </span>
  );
}
