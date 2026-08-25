import { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../../provider/AuthProvider';

import { Center, Flex, Checkbox, Container, TextInput, Button } from '@mantine/core';
import { useForm } from '@mantine/form';
export const LoginPage = () =>
{
  const {login} = useContext(AuthContext);
  const navigate = useNavigate();

  const form = useForm({
    mode: 'uncontrolled',
    initialValues: 
    {
      email: '',
      password: '',
      remember: false,
    },
    validate: 
    {
      email: (value) => (/^\S+@\S+$/.test(value) ? null : 'Invalid email'),
      password: (value) => (value.length >= 4 ? null : "To short password"),
    },
  });
  const handleSubmit = (values) =>
  {
    login();
    navigate('/profile');
  }
  return(
    <Center maw={screen} h={950}>
      <Container w={400} bg='var(--mantine-color-default)' bd='2px solid var(--mantine-color-default-border)' pb='md' pt='md' bdrs={30}>
        <form onSubmit={form.onSubmit(handleSubmit)}>
          <Flex gap='md' direction='column' align='stretch'>
            <Center><h1>Login</h1></Center>
            <TextInput
              size='lg'
              placeholder='email'
              key={form.key('email')}
              {...form.getInputProps('email')}
            />
            <TextInput
              size='lg'
              placeholder='password'
              type='password'
              key={form.key('password')}
              {...form.getInputProps('password')}
            />
            <Checkbox
              size='md'
              label='Remember me'
              key={form.key('remember')}
              {...form.getInputProps('remember', {type: 'checkbox'})}
            />
            <Button type='submit' size='lg'>login</Button>
          </Flex>
        </form>
      </Container>
    </Center>
  )
}