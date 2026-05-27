import { useState, useEffect } from 'react';
import api from '../services/api';
import {
  Container,
  Title,
  SimpleGrid,
  Paper,
  Text,
  Table,
  Badge,
  Group,
  LoadingOverlay,
  Button,
} from '@mantine/core';
import { IconUsers, IconCheck, IconAlertTriangle, IconReport } from '@tabler/icons-react';
import KpiCard from '../components/KpiCard';

function DashboardPage() {
  const [stats, setStats] = useState({ total_pais: 0, mensalidade_paga: 0, mensalidade_pendente: 0 });
  const [ultimosPais, setUltimosPais] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [resStats, resPais] = await Promise.all([
          api.get('/pais/estatisticas'),
          api.get('/pais?limit=5&skip=0'),
        ]);
        setStats(resStats.data);
        setUltimosPais(resPais.data.items || []);
      } catch (error) {
        console.error('Erro ao carregar dashboard:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleImprimir = () => window.print();

  if (loading) {
    return (
      <Container size="xl" py="xl">
        <LoadingOverlay visible />
      </Container>
    );
  }

  return (
    <Container size="xl" py="xl">
      <Group justify="space-between" mb="lg">
        <Title order={2} c="pink">📊 Dashboard - Brincando & Educando</Title>
        <Button leftSection={<IconReport size={18} />} variant="outline" onClick={handleImprimir}>
          Imprimir Relatório
        </Button>
      </Group>

      {/* KPIs */}
      <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="lg" mb="xl">
        <KpiCard
          title="Total de Pais"
          value={stats.total_pais}
          icon={<IconUsers size={24} />}
          color="blue"
        />
        <KpiCard
          title="Mensalidades Pagas"
          value={stats.mensalidade_paga}
          icon={<IconCheck size={24} />}
          color="green"
        />
        <KpiCard
          title="Mensalidades Pendentes"
          value={stats.mensalidade_pendente}
          icon={<IconAlertTriangle size={24} />}
          color="orange"
          isCritical={stats.mensalidade_pendente > 0}
        />
      </SimpleGrid>

      {/* Últimos cadastros */}
      <Paper p="lg" withBorder radius="md">
        <Title order={4} mb="md">📋 Últimos Cadastros</Title>
        <Table striped highlightOnHover>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Nome</Table.Th>
              <Table.Th>Filho(a)</Table.Th>
              <Table.Th>Turma</Table.Th>
              <Table.Th>Mensalidade</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {ultimosPais.length === 0 && (
              <Table.Tr>
                <Table.Td colSpan={4}>
                  <Text ta="center" c="dimmed" py="md">Nenhum registro ainda</Text>
                </Table.Td>
              </Table.Tr>
            )}
            {ultimosPais.map((p) => (
              <Table.Tr key={p.id}>
                <Table.Td>{p.nome}</Table.Td>
                <Table.Td>{p.nome_filho}</Table.Td>
                <Table.Td>{p.turma_filho || '-'}</Table.Td>
                <Table.Td>
                  <Badge color={p.mensalidade_paga ? 'green' : 'red'}>
                    {p.mensalidade_paga ? 'Paga' : 'Pendente'}
                  </Badge>
                </Table.Td>
              </Table.Tr>
            ))}
          </Table.Tbody>
        </Table>
      </Paper>
    </Container>
  );
}

export default DashboardPage;
