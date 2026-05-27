import { Paper, Text, Group, ThemeIcon } from '@mantine/core';

function KpiCard({ title, value, icon, color = 'blue', isCritical = false }) {
  return (
    <Paper p="lg" radius="md" withBorder shadow="sm" h="100%">
      <Group justify="space-between">
        <div>
          <Text size="xs" c="dimmed" tt="uppercase" fw={700}>
            {title}
          </Text>
          <Text fz={28} fw={700} c={isCritical ? 'red' : color}>
            {value}
          </Text>
        </div>
        <ThemeIcon size={48} radius="md" color={isCritical ? 'red' : color} variant="light">
          {icon}
        </ThemeIcon>
      </Group>
    </Paper>
  );
}

export default KpiCard;
