import { Box, Button, Stack } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { IconPlus } from "@tabler/icons-react";
import { useQuery } from "@tanstack/react-query";

import { GetTOTPs } from "../wailsjs/go/main/App";
import AddTOTPModal from "./components/AddTOTPModal";
import TOTP from "./components/TOTP";

export default function App() {
  const [addModalOpen, addModalControls] = useDisclosure(false);

  const totps = useQuery({
    queryKey: ["totps"],
    queryFn: async () => await GetTOTPs(),
  });

  return (
    <Box bg="#1e1e1e" mih="100vh" w="100vw" c="antiquewhite">
      <AddTOTPModal open={addModalOpen} close={addModalControls.close} />
      <Button
        leftSection={<IconPlus />}
        onClick={addModalControls.open}
        pos="fixed"
        bottom={20}
        right={20}
        size="xl"
        radius="xl"
        color="blue"
        variant="filled">
        Add
      </Button>

      <Stack align="start" p="md" gap="xl">
        {totps.isLoading && "Loading..."}
        {totps.isError && "Error loading TOTPs"}
        {totps.data?.length === 0 && "No TOTPs found, add one!"}
        {totps.data?.map((totp) => (
          <TOTP key={totp.ID} totp={totp} />
        ))}
      </Stack>
    </Box>
  );
}
