import React from 'react';
import { background, Box, Button, Container, Text, VStack } from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';

const PlanIntroPage: React.FC = () => {
  const nav = useNavigate();
  return (
    <Box style={styles.page}>
      <Container centerContent>
        <VStack gap={6}>
          <img src="https://file.aiquickdraw.com/imgcompressed/img/compressed_e759a8947c5c645131f172b00d4fa996.webp" alt="MealMate Logo" style={styles.logo} />
          <Text
  fontSize="60px"
  fontWeight="bold"
  color="#333"
  textAlign="center"
>
  Balanced meals = happier life, healthier tomorrow.
</Text>

          <Button colorScheme="teal" size="lg"  background={'#141212ff'} color={'white'} onClick={() => nav('/login')} style={styles.btn}>
            Login
          </Button>
          <Button colorScheme="green" size="lg" onClick={() => nav('/register')} style={styles.btn}>
            Register
          </Button>
        </VStack>
      </Container>
    </Box>
  );
};

const styles = {
  page: { display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', backgroundImage: 'url(https://img.freepik.com/free-photo/top-view-bowls-with-veggies-fruit-copy-space_23-2148585684.jpg?semt=ais_hybrid&w=740)', backgroundSize: 'cover', backgroundPosition: 'center' },
  logo: { width: 350, borderRadius: '50%' },
  btn: { width: '350px', height: '80px', marginTop: '20px', fontSize: '35px', borderRadius: '30px', transition: 'transform 0.3s ease', background: '#141212ff', color: 'white' },
};

export default PlanIntroPage;
