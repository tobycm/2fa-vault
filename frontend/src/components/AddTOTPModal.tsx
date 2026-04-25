import { Accordion, Button, Group, Modal, NumberInput, PasswordInput, Stack, TextInput } from "@mantine/core";
import { useForm } from "@mantine/form";
import { notifications } from "@mantine/notifications";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AddTOTP } from "../../wailsjs/go/main/App";
import { useTOTPs, type TOTP } from "../states/totps";

export default function AddTOTPModal({ open, close }: { open: boolean; close: () => void }) {
  const totps = useTOTPs((state) => state.totps);

  const form = useForm({
    initialValues: {
      secret: "",
      issuer: "",
      label: "",
      algorithm: "SHA1",
      digits: 6,
      period: 30,
    },
    validate: {
      secret: (value) =>
        value.length === 0 ? "Secret is required" : totps.some((totp) => totp.secret === value) ? "TOTP with this secret already exists" : null,
      issuer: (value) => (value.length === 0 ? "Issuer is required" : null),
      algorithm: (value) => (value.length === 0 ? "Algorithm is required" : null),
      digits: (value) => (value < 1 ? "Digits must be at least 1 digit" : null),
      period: (value) => (value < 1 ? "Period must be at least 1 seconds" : null),
    },
  });

  const queryClient = useQueryClient();

  const addTOTP = useMutation({
    mutationFn: async (newTOTP: Omit<TOTP, "ID">) => {
      await AddTOTP(newTOTP);
    },
    onSuccess: () => {
      close();
      form.reset();

      notifications.show({
        title: "Success",
        message: "TOTP added successfully",
        color: "green",
      });

      queryClient.invalidateQueries({ queryKey: ["totps"] });
    },
    onError: (error) => {
      notifications.show({
        title: "Error",
        message: `Failed to add TOTP: ${error instanceof Error ? error.message : "Unknown error"}`,
        color: "red",
      });
    },
  });

  return (
    <Modal opened={open} onClose={close} title="Add TOTP" centered>
      <form onSubmit={form.onSubmit((values) => addTOTP.mutate(values))}>
        <Stack gap="xs" justify="center" m="xs" align="center">
          <PasswordInput
            label="Secret"
            placeholder="Enter TOTP secret"
            w="100%"
            required
            key={form.key("secret")}
            {...form.getInputProps("secret")}
          />

          <Group justify="space-between" w="100%" align="center">
            <TextInput label="Issuer" placeholder="Slack, GOG, ..." w="45%" required key={form.key("issuer")} {...form.getInputProps("issuer")} />
            <TextInput label="Label" placeholder="you@me.dev" w="45%" key={form.key("label")} {...form.getInputProps("label")} />
          </Group>

          <Accordion variant="separated" w="100%">
            <Accordion.Item value="advanced">
              <Accordion.Control>Advanced Options</Accordion.Control>
              <Accordion.Panel>
                <TextInput
                  label="Algorithm"
                  placeholder="SHA1"
                  w="100%"
                  key={form.key("algorithm")}
                  {...form.getInputProps("algorithm")}
                  defaultValue="SHA1"
                />

                <Group justify="space-between" w="100%" align="center">
                  <NumberInput
                    label="Digits"
                    placeholder="Enter number of digits"
                    w="45%"
                    required
                    key={form.key("digits")}
                    {...form.getInputProps("digits")}
                  />
                  <NumberInput
                    label="Period"
                    placeholder="Enter period in seconds"
                    w="45%"
                    required
                    key={form.key("period")}
                    {...form.getInputProps("period")}
                  />
                </Group>
              </Accordion.Panel>
            </Accordion.Item>
          </Accordion>

          <Button type="submit" m="md">
            Add TOTP
          </Button>
        </Stack>
      </form>
    </Modal>
  );
}
