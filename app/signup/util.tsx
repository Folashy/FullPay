
'use client'

import React from "react";
import { forwardRef } from "react";
import ReactCountryFlag from "react-country-flag";
import Link from "next/link";
import Image from "next/image";
import Benefit from "@/public/assets/benefitFrame.svg";
import Mat from "@/public/assets/lowerMat.svg";
import BgPaint from "@/public/assets/bgPaint1.svg"
import { ReactElement,  } from "react";
import { useDisclosure } from '@mantine/hooks';
import { _allCountries } from "../utils/countries";
import {
  TextInput,
  PasswordInput,
  Stack,
  Button,
  Group,
  Text,
  Select,
} from "@mantine/core";
import { z } from "zod";
import { signupFormValidator } from "../utils/validators";
import { useForm, zodResolver } from "@mantine/form";
import AuthNav from "../ui/navbar/authNav";
interface ItemProps extends React.ComponentPropsWithoutRef<"div"> {
  flag: string;
  label: string;
  description: string;
}
import { useRegister } from "@/api/hooks/auth";

// eslint-disable-next-line react/display-name
export const SelectItem = forwardRef<HTMLDivElement, ItemProps>(
    ({ flag, label, description, ...others }: ItemProps, ref) => (
      <div ref={ref} {...others} key={label}>
        <Group noWrap>
          <ReactCountryFlag countryCode={flag} svg />
          <div>
            <Text size="sm">{label}</Text>
          </div>
        </Group>
      </div>
    )
  );

