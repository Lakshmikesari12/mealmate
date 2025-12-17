import React, { useState } from 'react';
import {
  Box, Button, Container, Input, Link, Text, VStack
} from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';
import { red } from '@mui/material/colors';

const LoginPage: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [pw, setPw] = useState('');
  const [error, setError] = useState('');

  const styles = {
    page: { display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', background: '#add0d6ff' },
    logo: { width: 400, height: 300, marginBottom: 0 },
    input: {
      color: 'white', border: '1px solid #ccc', width: '450px',
      height: '70px', marginTop: '20px', fontSize: '40px',
      borderRadius: '10px', background: '#792d2dff'
    },
    button: {
      width: '320px', height: '100px', marginTop: '20px',
      fontSize: '40px', borderRadius: '30px',
      background: '#141212ff', color: 'white',
    },
  };

  return (
    <Box style={styles.page}>
      <Container centerContent>
        <VStack gap={6} mt={8}>
          <img
            src="https://file.aiquickdraw.com/imgcompressed/img/compressed_e759a8947c5c645131f172b00d4fa996.webp"
            alt="MealMate Logo"
            style={styles.logo}
          />
          <Text fontSize="70px" fontWeight="bold">Login to MealMate</Text>

          <Input
            placeholder="Email"
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            style={styles.input}
            required
          />
          <Input
            placeholder="Password"
            type="password"
            value={pw}
            onChange={e => setPw(e.target.value)}
            style={styles.input}
            required
          />

          {error && <Text color="red.500" fontSize="20px">{error}</Text>}

          <Button style={styles.button}>
            Login
          </Button>

          <Text fontSize="24px">
            Don’t have an account?{' '}
            <Link
              style={{ textDecoration: 'underline', color: red[500] }}
              onClick={() => navigate('/register')}
              cursor="pointer"
            >
              Register here
            </Link>
          </Text>
        </VStack>
      </Container>
    </Box>
  );
};

export default LoginPage;