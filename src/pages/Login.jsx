import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import {
  Container,
  Paper,
  Title,
  TextInput,
  PasswordInput,
  Button,
  Stack,
  Text,
  Notification,
  Center,
} from '@mantine/core';
import { useForm } from '@mantine/form';
import { IconAt, IconLock } from '@tabler/icons-react';

function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const form = useForm({
    initialValues: { email: '', senha: '' },
    validate: {
      email: (v) => (/^\S+@\S+$/.test(v) ? null : 'Email inválido'),
      senha: (v) => (!v ? 'Senha obrigatória' : null),
    },
  });

  const onSubmit = async (values) => {
    setLoading(true);
    setError('');
    try {
      const { data } = await api.post('/auth/login', values);
      localStorage.setItem('user-data', JSON.stringify(data.usuario));
      navigate('/dashboard');
    } catch (err) {
      setError('Email ou senha inválidos');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Center mih="100vh" bg="gray.0">
      <Container size={420} w="100%">
        <Paper radius="md" p="xl" withBorder shadow="md">
          <Title order={2} ta="center" mb="xs" c="pink">
            🎨 Brincando & Educando
          </Title>
          <Text c="dimmed" size="sm" ta="center" mb="lg">
            Sistema de Gestão Escolar
          </Text>

          <form onSubmit={form.onSubmit(onSubmit)}>
            <Stack>
              <TextInput
                label="Email"
                placeholder="diretora@escola.com"
                leftSection={<IconAt size={16} />}
                {...form.getInputProps('email')}
              />
              <PasswordInput
                label="Senha"
                placeholder="Sua senha"
                leftSection={<IconLock size={16} />}
                {...form.getInputProps('senha')}
              />
            </Stack>

            {error && (
              <Notification color="red" mt="md" onClose={() => setError('')}>
                {error}
              </Notification>
            )}

            <Button type="submit" fullWidth mt="xl" color="pink" loading={loading}>
              Entrar
            </Button>
          </form>
        </Paper>
      </Container>
    </Center>
  );
}

export default LoginPage;
