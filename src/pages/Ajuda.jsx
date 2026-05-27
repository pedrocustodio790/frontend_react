import { Container, Title, Accordion, Text, List, ThemeIcon } from '@mantine/core';
import { IconDashboard, IconPackage, IconAccessible } from '@tabler/icons-react';

function AjudaPage() {
  return (
    <Container size="md" py="xl">
      <Title order={2} mb="lg" c="pink">📚 Guia Rápido - Brincando & Educando</Title>

      <Accordion variant="separated" radius="md">
        {/* Dashboard */}
        <Accordion.Item value="dashboard">
          <Accordion.Control icon={<IconDashboard size={20} />}>
            <Text fw={500}>O que é o Dashboard?</Text>
          </Accordion.Control>
          <Accordion.Panel>
            <Text size="sm" c="dimmed">
              O Dashboard é sua tela inicial. Mostra o resumo do sistema:
            </Text>
            <List size="sm" mt="xs" spacing="xs">
              <List.Item>Total de pais cadastrados</List.Item>
              <List.Item>Mensalidades pagas e pendentes</List.Item>
              <List.Item>Últimos registros adicionados</List.Item>
            </List>
          </Accordion.Panel>
        </Accordion.Item>

        {/* Gerenciar Pais */}
        <Accordion.Item value="pais">
          <Accordion.Control icon={<IconPackage size={20} />}>
            <Text fw={500}>Como gerenciar os Pais?</Text>
          </Accordion.Control>
          <Accordion.Panel>
            <List size="sm" spacing="md">
              <List.Item>
                <Text fw={500}>Adicionar:</Text> Clique em "Novo Registro" e preencha os dados do pai/responsável.
              </List.Item>
              <List.Item>
                <Text fw={500}>Editar:</Text> Clique no ícone de lápis ✏️ para alterar os dados.
              </List.Item>
              <List.Item>
                <Text fw={500}>Excluir:</Text> Clique no ícone de lixeira 🗑️ para remover (não pode ser desfeito).
              </List.Item>
              <List.Item>
                <Text fw={500}>Buscar:</Text> Use a barra de pesquisa para filtrar por nome, filho ou telefone.
              </List.Item>
            </List>
          </Accordion.Panel>
        </Accordion.Item>

        {/* Acessibilidade */}
        <Accordion.Item value="acessibilidade">
          <Accordion.Control icon={<IconAccessible size={20} />}>
            <Text fw={500}>Dicas de Uso</Text>
          </Accordion.Control>
          <Accordion.Panel>
            <List size="sm" spacing="xs">
              <List.Item>Use o navegador em tamanho normal (100%)</List.Item>
              <List.Item>O sistema funciona em celular e computador</List.Item>
              <List.Item>Mantenha os dados sempre atualizados</List.Item>
              <List.Item>Em caso de dúvidas, entre em contato com o suporte</List.Item>
            </List>
          </Accordion.Panel>
        </Accordion.Item>
      </Accordion>
    </Container>
  );
}

export default AjudaPage;
