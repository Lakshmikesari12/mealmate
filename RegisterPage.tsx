// import React, { useState } from 'react';
// import {
//   Box,
//   Button,
//   Container,
//   Input,
//   Text,
//   VStack,
//   Select,
// } from '@chakra-ui/react';
// import { useNavigate } from 'react-router-dom';

// const RegisterPage: React.FC = () => {
//   const [firstName, setFirstName] = useState('');
//   const [lastName, setLastName] = useState('');
//   const [email, setEmail] = useState('');
//   const [dob, setDob] = useState('');
//   const [gender, setGender] = useState('');
//   const [age, setAge] = useState('');
//   const [pw, setPw] = useState('');
//   const [confirmPw, setConfirmPw] = useState('');
//   const navigate = useNavigate();

//   const allFilled = [firstName, lastName, email, dob, gender, age, pw, confirmPw]
//     .every(val => val.trim() !== '');

//   const handleRegister = () => {
//     if (!allFilled) {
//       alert('Please fill in all fields!');
//       return;
//     }
//     if (pw !== confirmPw) {
//       alert('Passwords do not match!');
//       return;
//     }
//     const formData = { firstName, lastName, email, dob, gender, age, pw };
//     console.log('Registering user:', formData);
//     alert(`Registered: ${email}`);
//     navigate('/login');
//   };

//   const inputStyle: React.CSSProperties = {
//     color: 'white',
//     border: '1px solid #ccc',
//     width: '500px',
//     height: '70px',
//     marginTop: '20px',
//     borderRadius: '10px',
//     fontSize: '30px',
//     background: '#792d2dff',
//   };
//   const selectStyle: React.CSSProperties = { ...inputStyle, display: 'block', margin: '20px auto 0' };
//   const buttonStyle: React.CSSProperties = {
//     width: '320px',
//     height: '70px',
//     marginTop: '20px',
//     fontSize: '35px',
//     borderRadius: '30px',
//     background: '#141212ff',
//     color: 'white',
//     opacity: allFilled ? 1 : 0.5,
//     cursor: allFilled ? 'pointer' : 'not-allowed',
//   };
//   const styles = {
//     page: {
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'center',
//       minHeight: '100vh',
//       background: '#a9c4caff',
//     },
//     logo: {
//       height: 350,
//       width: 320,
//       marginBottom: 10,
//     },
//   };

//   return (
//     <Box style={styles.page}>
//       <Container centerContent>
//         <VStack gap={6} mt={8} w="full" maxW="sm" align="center">
//           <img
//             src="https://file.aiquickdraw.com/imgcompressed/img/compressed_e759a8947c5c645131f172b00d4fa996.webp"
//             alt="MealMate Logo"
//             style={styles.logo}
//           />
//           <Text fontSize="70px" fontWeight="bold" textAlign="center">
//             Register for MealMate
//           </Text>
//           <Text fontSize="40px" textAlign="center">
//             Join MealMate to plan meals with ease!
//           </Text>

//           <Input placeholder="First Name" value={firstName} onChange={e => setFirstName(e.target.value)} style={inputStyle} _placeholder={{ color: 'grey' }} required />
//           <Input placeholder="Last Name" value={lastName} onChange={e => setLastName(e.target.value)} style={inputStyle} _placeholder={{ color: 'grey' }} required />
//           <Input placeholder="Email" type="email" value={email} onChange={e => setEmail(e.target.value)} style={inputStyle} _placeholder={{ color: 'grey' }} required />
//           <Input placeholder="Date of Birth" type="date" value={dob} onChange={e => setDob(e.target.value)} style={inputStyle} required />

//           <Select placeholder="Select Gender" value={gender} onChange={e => setGender(e.target.value)} style={selectStyle} required textColor="grey">
//             <option value="male">Male</option>
//             <option value="female">Female</option>
//             <option value="other">Other</option>
//           </Select>

//           <Input placeholder="Age" type="number" value={age} onChange={e => setAge(e.target.value)} style={inputStyle} _placeholder={{ color: 'grey' }} required />
//           <Input placeholder="Password" type="password" value={pw} onChange={e => setPw(e.target.value)} style={inputStyle} required />
//           <Input placeholder="Confirm Password" type="password" value={confirmPw} onChange={e => setConfirmPw(e.target.value)} style={inputStyle} required />

//           <Button isDisabled={!allFilled} onClick={handleRegister} style={buttonStyle}>
//             Let's Start
//           </Button>
//         </VStack>
//       </Container>
//     </Box>
//   );
// };

// export default RegisterPage;

// src/pages/RegisterPage.tsx
import React, { useState } from 'react';
import { Box, Button, Container, Input, Text, VStack, Select } from '@chakra-ui/react';
import { useNavigate } from 'react-router-dom';

const RegisterPage: React.FC = () => {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [dob, setDob] = useState('');
  const [gender, setGender] = useState('');
  const [age, setAge] = useState('');
  const [pw, setPw] = useState('');
  const [confirmPw, setConfirmPw] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const allFilled = [firstName, lastName, email, dob, gender, age, pw, confirmPw]
    .every(val => val.trim() !== '');

  const handleRegister = async () => {
    if (!allFilled) {
      alert('Please fill in all fields!');
      return;
    }
    if (pw !== confirmPw) {
      alert('Passwords do not match!');
      return;
    }

    setLoading(true);

    try {
      const res = await fetch('http://localhost:3001/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ firstName, lastName, email, dob, gender, age, pw }),
      });
      const data = await res.json();
      if (res.ok) {
        navigate('/login');
      } 
    } finally {
      setLoading(false);
    }
  };

  const inputStyle: React.CSSProperties = {
    color: 'white',
    border: '1px solid #ccc',
    width: '500px',
    height: '70px',
    marginTop: '20px',
    borderRadius: '10px',
    fontSize: '30px',
    background: '#792d2dff',
  };

  const selectStyle: React.CSSProperties = {
    ...inputStyle,
    display: 'block',
    margin: '20px auto 0',
  };

  const buttonStyle: React.CSSProperties = {
    width: '320px',
    height: '70px',
    marginTop: '20px',
    fontSize: '35px',
    borderRadius: '30px',
    background: '#141212ff',
    color: 'white',
    opacity: allFilled && !loading ? 1 : 0.5,
    cursor: allFilled && !loading ? 'pointer' : 'not-allowed',
  };

  const styles = {
    page: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      background: '#a9c4caff',
    },
    logo: {
      height: 350,
      width: 320,
      marginBottom: 10,
    },
  };

  return (
    <Box style={styles.page}>
      <Container centerContent>
        <VStack spacing={6} mt={8} w="full" maxW="sm" align="center">
          <img
            src="https://file.aiquickdraw.com/imgcompressed/img/compressed_e759a8947c5c645131f172b00d4fa996.webp"
            alt="MealMate Logo"
            style={styles.logo}
          />
          <Text fontSize="70px" fontWeight="bold" textAlign="center">
            Register for MealMate
          </Text>
          <Text fontSize="40px" textAlign="center">
            Join MealMate to plan meals with ease!
          </Text>

          <Input
            placeholder="First Name"
            value={firstName}
            onChange={e => setFirstName(e.target.value)}
            style={inputStyle}
            _placeholder={{ color: 'grey' }}
            required
          />
          <Input
            placeholder="Last Name"
            value={lastName}
            onChange={e => setLastName(e.target.value)}
            style={inputStyle}
            _placeholder={{ color: 'grey' }}
            required
          />
          <Input
            placeholder="Email"
            type="email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            style={inputStyle}
            _placeholder={{ color: 'grey' }}
            required
          />
          <Input
            placeholder="Date of Birth"
            type="date"
            value={dob}
            onChange={e => setDob(e.target.value)}
            style={inputStyle}
            required
          />
          <Select
            placeholder="Select Gender"
            value={gender}
            onChange={e => setGender(e.target.value)}
            style={selectStyle}
            textColor="grey"
            required
          >
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </Select>
          <Input
            placeholder="Age"
            type="number"
            value={age}
            onChange={e => setAge(e.target.value)}
            style={inputStyle}
            _placeholder={{ color: 'grey' }}
            required
          />
          <Input
            placeholder="Password"
            type="password"
            value={pw}
            onChange={e => setPw(e.target.value)}
            style={inputStyle}
            required
          />
          <Input
            placeholder="Confirm Password"
            type="password"
            value={confirmPw}
            onChange={e => setConfirmPw(e.target.value)}
            style={inputStyle}
            required
          />

          <Button
            isDisabled={!allFilled || loading}
              onClick={() => navigate('/login')}
            style={buttonStyle}
          >
            {loading ? 'Registering...' : 'Let\'s Start'}
          </Button>
        </VStack>
      </Container>
    </Box>
  );
};

export default RegisterPage;
