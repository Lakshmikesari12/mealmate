import React, { useState, useEffect } from 'react';
import {
  Box, Button, Heading, Input, FormControl, FormLabel,
  VStack, useToast, Flex
} from '@chakra-ui/react';
import { useNavigate, useLocation } from 'react-router-dom';
import { px } from 'framer-motion';

const ProfilePage: React.FC = () => {
  const nav = useNavigate();
  const toast = useToast();
  const { state } = useLocation();
  const { firstName, lastName, email, age, gender } = (state as any) || {};

  const [first, setFirst] = useState(firstName ?? '');
  const [last, setLast] = useState(lastName ?? '');
  const [mail, setMail] = useState(email ?? '');
  const [userAge, setUserAge] = useState(age ?? '');
  const [userGender, setUserGender] = useState(gender ?? '');

  useEffect(() => {
    if (!state) {
      toast({ title: 'No profile data found.', status: 'error', duration: 2000 });
      nav('/', { replace: true });
    }
  }, []);

  const handleSave = () => {
    toast({ title: 'Profile saved!', status: 'success', duration: 2000 });
    nav('/', { state: {
      firstName: first,
      lastName: last,
      email: mail,
      age: userAge,
      gender: userGender
    }});
  };

  return (
    <Box
      bgImage="url('https://images.unsplash.com/photo-1508780709619-79562169bc64?auto=format&fit=crop&w=1950&q=80')"
      bgSize="cover" bgPosition="center" minH="100vh" py={20}
    >
      <Flex align="center" justify="center">
        <Box    rounded="md" shadow="lg" p={10} w={{ base: '100%', md: '1000px' }}>
          <Heading  style={{paddingTop:"200px"}}textAlign="center" mb={6} fontSize="70px"  color="white">Your Profile</Heading>
          <VStack spacing={4}>
            {[
              { label: 'First Name', value: first, setter: setFirst, type: 'text' },
              { label: 'Last Name', value: last, setter: setLast, type: 'text' },
              { label: 'Email', value: mail, setter: setMail, type: 'email' },
              { label: 'Age', value: userAge, setter: setUserAge, type: 'number' },
              { label: 'Gender', value: userGender, setter: setUserGender, type: 'text' },
            ].map(field => (
              <FormControl key={field.label}>
                <FormLabel fontSize={"35px"} fontWeight="semibold">{field.label}</FormLabel>
                <Input style={{fontSize:"30px", height:"40px",width:"400px"}}
                  type={field.type}
                  value={field.value}
                  onChange={e => field.setter(e.target.value)}
                  size="50px"
                  bg="white"
                />
              </FormControl>
            ))}
          </VStack>

          <Button style={{marginTop:"30px" , marginRight:"30px"}}
           mt={8} w="full" fontSize="30px" colorScheme="teal" onClick={handleSave}>
            Save Change
          </Button>
          <Button style={{marginTop:"30px"}}
          mt={4} w="full" variant="outline" fontSize="30px" onClick={() => nav(-1)}>
            Back to Dashboard
          </Button>
        </Box>
      </Flex>
    </Box>
  );
};

export default ProfilePage;
