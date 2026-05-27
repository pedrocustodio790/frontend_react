import { useState, useEffect, useCallback } from 'react';
import api from '../services/api';
import {
  Container,
  Title,
  Paper,
  Table,
  Button,
  TextInput,
  Badge,
  ActionIcon,
  Group,
  Text,
  Box,
  Modal,
  Textarea,
  Stack,
  LoadingOverlay,
  Pagination,
  Switch,
  NumberInput,
  Grid,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import { useForm } from '@mantine/form';
import {
  IconEdit,
  IconTrash,
  IconSearch,
  IconPlus,
  IconCheck,
  IconX,
} from '@tabler/icons-react'
// No final dos imports
import { IconCash } from '@tabler/icons-react';

// Na tabela, na coluna de ações, adiciona:
<ActionIcon variant="light" color="green" onClick={() => handlePagamento(p)} title="Registrar pagamento">
  <IconCash size={16} />
</ActionIcon> ;

function PaisPage() {
  const [pais, setPais] = useState([]);
  const [loading, setLoading] = useState(true);
  const [termo, setTermo] = useState('');
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [editingPais, setEditingPais] = useState(null);
  const [opened, { open, close }] = useDisclosure(false);
  const [deleteModal, { open: openDelete, close: closeDelete }] = useDisclosure(false);
  const [paisToDelete, setPaisToDelete] = useState(null);
  const limit = 10;

  const form = useForm({
    initialValues: {
      nome: '',
      telefone: '',
      email: '',
      nome_filho: '',
      turma_filho: '',
      mensalidade_paga: false,
      observacoes: '',
    },
    validate: {
      nome: (v) => (!v ? 'Nome obrigatório' : null),
      telefone: (v) => (!v ? 'Telefone obrigatório' : null),
      nome_filho: (v) => (!v ? 'Nome do filho obrigatório' : null),
    },
  });

  const fetchPais = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/pais', {
        params: { termo, skip: (page - 1) * limit, limit },
      });
      setPais(data.items || []);
      setTotal(data.total || 0);
    } catch (err) {
      console.error('Erro ao carregar:', err);
    } finally {
      setLoading(false);
    }
  }, [page, termo]);

  useEffect(() => { fetchPais(); }, [fetchPais]);

  const handleSubmit = async (values) => {
    try {
      if (editingPais) {
        await api.put(`/pais/${editingPais.id}`, values);
      } else {
        await api.post('/pais', values);
      }
      close();
      form.reset();
      setEditingPais(null);
      fetchPais();
    } catch (err) {
      console.error('Erro ao salvar:', err);
    }
  };

  const handleEdit = (p) => {
    setEditingPais(p);
    form.setValues({
      nome: p.nome,
      telefone: p.telefone,
      email: p.email || '',
      nome_filho: p.nome_filho,
      turma_filho: p.turma_filho || '',
      mensalidade_paga: p.mensalidade_paga,
      observacoes: p.observacoes || '',
    });
    open();
  };

  const handleDeleteClick = (p) => {
    setPaisToDelete(p);
    openDelete();
  };

  const confirmDelete = async () => {
    if (paisToDelete) {
      await api.delete(`/pais/${paisToDelete.id}`);
      closeDelete();
      setPaisToDelete(null);
      fetchPais();
    }
  };

  const handleToggleMensalidade = async (p) => {
    await api.put(`/pais/${p.id}`, { mensalidade_paga: !p.mensalidade_paga });
    fetchPais();
  };

  const handleNew = () => {
    setEditingPais(null);
    form.reset();
    open();
  };

  const totalPages = Math.ceil(total / limit);

  return (
    <Container size="xl" py="xl">
      <Group justify="space-between" mb="lg">
        <Title order={2} c="pink">🎨 Pais - Brincando & Educando</Title>
        <Button leftSection={<IconPlus size={18} />} color="pink" onClick={handleNew}>
          Novo Registro
        </Button>
      </Group>

      {/* Barra de busca */}
      <Paper p="md" mb="lg" withBorder>
        <TextInput
          placeholder="Buscar por nome, filho ou telefone..."
          leftSection={<IconSearch size={16} />}
          value={termo}
          onChange={(e) => { setTermo(e.target.value); setPage(1); }}
        />
      </Paper>

      {/* Tabela */}
      <Paper withBorder pos="relative">
        <LoadingOverlay visible={loading} />
        <Table striped highlightOnHover>
          <Table.Thead>
            <Table.Tr>
              <Table.Th>Nome do Pai</Table.Th>
              <Table.Th>Telefone</Table.Th>
              <Table.Th>Filho(a)</Table.Th>
              <Table.Th>Turma</Table.Th>
              <Table.Th>Mensalidade</Table.Th>
              <Table.Th>Ações</Table.Th>
            </Table.Tr>
          </Table.Thead>
          <Table.Tbody>
            {pais.length === 0 && !loading && (
              <Table.Tr>
                <Table.Td colSpan={6}>
                  <Text ta="center" c="dimmed" py="xl">Nenhum registro encontrado</Text>
                </Table.Td>
              </Table.Tr>
            )}
            {pais.map((p) => (
              <Table.Tr key={p.id}>
                <Table.Td fw={500}>{p.nome}</Table.Td>
                <Table.Td>{p.telefone}</Table.Td>
                <Table.Td>{p.nome_filho}</Table.Td>
                <Table.Td>{p.turma_filho || '-'}</Table.Td>
                <Table.Td>
                  <Group gap="xs">
                    <Badge color={p.mensalidade_paga ? 'green' : 'red'} variant="light">
                      {p.mensalidade_paga ? 'Paga' : 'Pendente'}
                    </Badge>
                    <ActionIcon
                      variant="subtle"
                      color={p.mensalidade_paga ? 'red' : 'green'}
                      onClick={() => handleToggleMensalidade(p)}
                      title={p.mensalidade_paga ? 'Marcar como pendente' : 'Marcar como paga'}
                    >
                      {p.mensalidade_paga ? <IconX size={16} /> : <IconCheck size={16} />}
                    </ActionIcon>
                  </Group>
                </Table.Td>
                <Table.Td>
                  <Group gap="xs">
                    <ActionIcon variant="light" color="blue" onClick={() => handleEdit(p)} title="Editar">
                      <IconEdit size={16} />
                    </ActionIcon>
                    <ActionIcon variant="light" color="red" onClick={() => handleDeleteClick(p)} title="Excluir">
                      <IconTrash size={16} />
                    </ActionIcon>
                  </Group>
                </Table.Td>
              </Table.Tr>
            ))}
          </Table.Tbody>
        </Table>
      </Paper>

      {/* Paginação */}
      {totalPages > 1 && (
        <Group justify="center" mt="lg">
          <Pagination total={totalPages} value={page} onChange={setPage} color="pink" />
        </Group>
      )}

      {/* Modal de Cadastro/Edição */}
      <Modal opened={opened} onClose={close} title={editingPais ? 'Editar Registro' : 'Novo Registro'} size="lg">
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Stack>
            <Grid>
              <Grid.Col span={6}>
                <TextInput label="Nome do Pai/Responsável" {...form.getInputProps('nome')} />
              </Grid.Col>
              <Grid.Col span={6}>
                <TextInput label="Telefone" {...form.getInputProps('telefone')} />
              </Grid.Col>
            </Grid>
            <TextInput label="Email" {...form.getInputProps('email')} />
            <Grid>
              <Grid.Col span={6}>
                <TextInput label="Nome do Filho(a)" {...form.getInputProps('nome_filho')} />
              </Grid.Col>
              <Grid.Col span={6}>
                <TextInput label="Turma" {...form.getInputProps('turma_filho')} />
              </Grid.Col>
            </Grid>
            <Textarea label="Observações" {...form.getInputProps('observacoes')} />
            <Switch
              label="Mensalidade Paga"
              {...form.getInputProps('mensalidade_paga', { type: 'checkbox' })}
            />
            <Button type="submit" color="pink" fullWidth mt="md">
              Salvar
            </Button>
          </Stack>
        </form>
      </Modal>

      {/* Modal de Confirmação de Delete */}
      <Modal opened={deleteModal} onClose={closeDelete} title="Confirmar Exclusão" size="sm">
        <Text mb="lg">
          Tem certeza que deseja excluir <strong>{paisToDelete?.nome}</strong>?
        </Text>
        <Group justify="flex-end">
          <Button variant="outline" onClick={closeDelete}>Cancelar</Button>
          <Button color="red" onClick={confirmDelete}>Excluir</Button>
        </Group>
      </Modal>
    </Container>
  );
}

export default PaisPage;
