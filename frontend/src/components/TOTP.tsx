import { Group, Image, Stack, Title, useMantineTheme } from "@mantine/core";
import type { TOTP } from "../states/totps";

import google from "../assets/images/google.png";

export default function TOTP({ totp }: { totp: TOTP }) {
  const theme = useMantineTheme();

  return (
    <Stack align="start" p="sm" bdrs="lg" bg="dark" w="100%" style={{ boxShadow: theme.shadows.xs }}>
      <Group w="100%" align="center">
        <Image src={google} alt="TOTP Placeholder" w={32} />
        <Title lineClamp={1} w="80%" style={{ wordBreak: "break-all" }} order={2}>
          {totp.issuer}
          {!!totp.label && ` - ${totp.label}`}
        </Title>
      </Group>
      <Title order={1}>123 456</Title>
    </Stack>
  );
}
