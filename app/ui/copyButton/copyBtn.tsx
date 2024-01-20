"use client";

import React from "react";
import { CopyButton, ActionIcon, Tooltip } from "@mantine/core";
import Image from "next/image";
import Copy from "@/public/icons/copy.svg";
// import { IconCopy, IconCheck } from '@tabler/icons-react';
interface CopyBtnProps {
  value: string;
  onCopy?: string;
  onCopied?: string;
}

const CopyBtn = ({ value, onCopy = "Copy", onCopied = "Copied" }: CopyBtnProps) => {
  return (
    <div>
      <CopyButton value={value} timeout={2000}>
        {({ copied, copy }) => (
          <Tooltip
            label={copied ? onCopied : onCopy}
            withArrow
            position="right"
          >
            <ActionIcon color={copied ? "teal" : "gray"} onClick={copy}>
              {copied ? <Image src={Copy} alt="VFD Bank Logo" /> : <Image src={Copy} alt="VFD Bank Logo" />}
            </ActionIcon>
          </Tooltip>
        )}
      </CopyButton>
    </div>
  );
};

export default CopyBtn;
