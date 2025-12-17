import React from 'react';
import { Button, VStack, Heading, Text, background } from '@chakra-ui/react';
import { Box, Container } from '@mui/material';
import { useNavigate } from 'react-router-dom';


// Put your logo in /public/images/logo.png (React will serve it as /images/logo.png)
const logoSrc = process.env.PUBLIC_URL + 'data:image/jpeg;base64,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';

const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  const handleStartClick = () => {
    navigate('/PlanIntroPage'); // Adjust route if needed
  };

  return (
    <Box sx={styles.landingPage} >
      <Container maxWidth="md">
        <VStack gap={8} mt={12}>
          <Box>
            <img
              src={logoSrc}
              alt="MealMate Logo"
              style={styles.logo}
            />
          </Box>
          <Heading
            as="h1"
            size="40px"
            color="black" // darker teal-ish
            style={{ fontSize: '100px' }}
          >
            MealMate
          </Heading>
          <Text
            fontSize="45px"
            color="#4A5568"
            textAlign="center"
          >
            Simplifying your meal planning, one recipe at a time.
          </Text>
          <Button
            colorScheme="blue"
            size="30px"
            background={'#141212ff'} // Chakra UI blue
            color="white"
            onClick={handleStartClick}
            style={styles.ctaButton}
            _hover={{ transform: 'scale(1.05)' }}
          >
            Let's Get Started with Our Food Plan
          </Button>
        </VStack>
      </Container>
    </Box>
  );
};

const styles = {
  landingPage: {
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundImage: `url(${process.env.PUBLIC_URL}https://static.vecteezy.com/system/resources/thumbnails/040/139/916/small_2x/ai-generated-generative-ai-frame-of-food-waste-compost-and-soil-environmental-concept-white-background-biodegradable-kitchen-waste-composting-organic-food-photo.jpg)`,
    backgroundRepeat: 'no-repeat',
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    textAlign: 'center' as const,
    padding: '0 20px',
  },
  logo: {
    width: '350px',
    height: '330px',
    borderRadius: '12px',
    boxShadow: '0 6px 12px rgba(0, 0, 0, 0.15)',
  },
  ctaButton: {
    marginTop: '16px',
    padding: '16px 32px',
    fontSize: '45px',
    borderRadius: '40px',
    transition: 'transform 0.3s ease',
  },
};

export default LandingPage;
