import { useState, useEffect } from 'react';
import api from '../services/api';
import {
  Container,
  Title,
  Paper,
  Table,
  Badge,
  Text,
  Box,
  LoadingOverlay,
  Pagination,
  Group,
} from '@mantine/core';

function HistoricoPage() {
  const [historico, setHistorico] = useState([]);
  const [loading, setLoading] = useState(true);
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const limit = 10;

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const { data } = await api.get(`/historico?page=${page - 1}&size=${limit}`);
        setHistorico(data.content || data.items || []);
        setTotal(data.totalElements || data.total || 0);
      } catch (error) {
        console.error('Erro ao buscar histórico:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [page]);

  const totalPages = Math.ceil(total / limit);

  const getTipoColor = (tipo) => {
    return tipo === 'ENTRADA' ? 'green' : 'red';
  };

  return (
    <Container size="xl" py="xl">
      <Title order={2} mb="lg" c="pink">📋 Histórico de Movimentações</Title>

      <Paper withBorder pos="relative">
        <LoadingOverlay visible={loading} />
        <Table striped highlightOnHover>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Data e Hora</Table.Th>
              <Table.Th>Item</Table.Th>
              <Table.Th>Tipo</Table.Th>
              <Table.Th>Quantidade</Table.Th>
              <Table.Th>Usuário</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {historico.length === 0 && !loading && (
              <Table.Tr>
                <Table.Td colSpan={5}>
                  <Text ta="center" c="dimmed" py="xl">Nenhum histórico encontrado</Text>
                </Table.Td>
              </Table.Tr>
            )}
            {historico.map((item) => (
              <Table.Tr key={item.id}>
                <Table.Td>{new Date(item.dataHora).toLocaleString('pt-BR')}</Table.Td>
                <Table.Td>{item.componenteNome || item.item || '-'}</Table.Td>
                <Table.Td>
                  <Badge color={getTipoColor(item.tipo)}>{item.tipo}</Badge>
                </Table.Td>
                <Table.Td>{item.quantidade}</Table.Td>
                <Table.Td>{item.usuario}</Table.Td>
              </Table.Tr>
            ))}
          </Table.Tbody>
        </Table>
      </Paper>

      {totalPages > 1 && (
        <Group justify="center" mt="lg">
          <Pagination total={totalPages} value={page} onChange={setPage} color="pink" />
        </Group>
      )}
    </Container>
  );
}

export default HistoricoPage;
