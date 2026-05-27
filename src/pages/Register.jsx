import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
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
  Anchor,
  Notification,
  Progress,
} from '@mantine/core';
import { useForm } from '@mantine/form';
import { IconAt, IconLock, IconUser } from '@tabler/icons-react';

function RegisterPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const getPasswordStrength = (password) => {
    let score = 0;
    if (!password) return 0;
    if (password.length >= 8) score += 25;
    if (/[a-z]/.test(password)) score += 25;
    if (/[A-Z]/.test(password)) score += 25;
    if (/[0-9]/.test(password)) score += 25;
    return score;
  };

  const form = useForm({
    initialValues: {
      nome: '',
      email: '',
      senha: '',
      confirmarSenha: '',
    },
    validate: {
      nome: (value) => {
        if (!value) return 'Nome obrigatório';
        if (value.length < 3) return 'Mínimo 3 caracteres';
        if (!/^[A-Za-záàâãéèêíïóôõöúçñÁÀÂÃÉÈÍÏÓÔÕÖÚÇÑ ]+$/.test(value)) 
          return 'Apenas letras';
        return null;
      },
      email: (value) => (/^\S+@\S+$/.test(value) ? null : 'Email inválido'),
      senha: (value) => {
        if (!value) return 'Senha obrigatória';
        if (value.length < 8) return 'Mínimo 8 caracteres';
        if (!/[a-z]/.test(value)) return 'Falta letra minúscula';
        if (!/[A-Z]/.test(value)) return 'Falta letra maiúscula';
        if (!/[0-9]/.test(value)) return 'Falta número';
        if (!/[@$!%*?&#]/.test(value)) return 'Falta caractere especial';
        return null;
      },
      confirmarSenha: (value, values) => {
        if (!value) return 'Confirme sua senha';
        if (value !== values.senha) return 'Senhas não conferem';
        return null;
      },
    },
  });

  const passwordStrength = getPasswordStrength(form.values.senha);
  const getColor = () => {
    if (passwordStrength <= 25) return 'red';
    if (passwordStrength <= 50) return 'orange';
    if (passwordStrength <= 75) return 'yellow';
    return 'green';
  };

  const onSubmit = async (values) => {
    setLoading(true);
    setError('');
    setSuccess(false);
    
    try {
      await api.post('/auth/register', {
        nome: values.nome,
        email: values.email,
        senha: values.senha,
      });
      setSuccess(true);
      setTimeout(() => navigate('/login'), 2000);
    } catch (err) {
      setError(err.response?.data?.detail || 'Erro ao cadastrar. Email já existe?');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container size={460} my={40}>
      <Paper radius="md" p="xl" withBorder shadow="md">
        <Title order={2} ta="center" mb="xs" c="pink">
          🎨 Brincando & Educando
        </Title>
        <Text c="dimmed" size="sm" ta="center" mb="lg">
          Criar Conta de Administrador
        </Text>

        <form onSubmit={form.onSubmit(onSubmit)}>
          <Stack>
            <TextInput
              label="Nome completo"
              placeholder="Seu nome"
              leftSection={<IconUser size={16} />}
              {...form.getInputProps('nome')}
            />

            <TextInput
              label="Email"
              placeholder="seu@email.com"
              leftSection={<IconAt size={16} />}
              {...form.getInputProps('email')}
            />

            <div>
              <PasswordInput
                label="Senha"
                placeholder="Crie uma senha forte"
                leftSection={<IconLock size={16} />}
                {...form.getInputProps('senha')}
              />
              {form.values.senha && (
                <>
                  <Progress value={passwordStrength} color={getColor()} mt="xs" size="sm" />
                  <Text size="xs" c="dimmed" mt={5}>
                    Mín. 8 caracteres, maiúscula, minúscula, número e símbolo (@$!%*?&#)
                  </Text>
                </>
              )}
            </div>

            <PasswordInput
              label="Confirmar Senha"
              placeholder="Repita a senha"
              leftSection={<IconLock size={16} />}
              {...form.getInputProps('confirmarSenha')}
            />
          </Stack>

          {error && (
            <Notification color="red" mt="md" onClose={() => setError('')}>
              {error}
            </Notification>
          )}

          {success && (
            <Notification color="green" mt="md">
              ✅ Conta criada! Redirecionando para o login...
            </Notification>
          )}

          <Button type="submit" fullWidth mt="xl" color="pink" loading={loading}>
            Cadastrar
          </Button>

          <Text ta="center" mt="md" size="sm">
            Já tem conta?{' '}
            <Anchor component={Link} to="/login" size="sm">
              Fazer login
            </Anchor>
          </Text>
        </form>
      </Paper>
    </Container>
  );
}

export default RegisterPage;
