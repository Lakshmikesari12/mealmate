// DashboardPage.tsx

import React, { useState, useRef, useEffect } from 'react';
import {
  Box, Button, Container, Heading, Input, Text, VStack,
  useToast, HStack, Textarea, Fade,
  Menu, MenuButton, MenuList, MenuItem, MenuDivider, Portal,
  useRadio, useRadioGroup,
} from '@chakra-ui/react';
import {
  PieChart as RePieChart, Pie, Cell, Tooltip as ReTooltip,
  BarChart, Bar, XAxis, YAxis, Tooltip as ReTooltip2,
} from 'recharts';
import { useNavigate, useLocation } from 'react-router-dom';

type PlanDay = { day: string; food: string; calories: number };
type FoodItem = { name: string; cal: number; benefits: string };

const vegFoods: FoodItem[] = [
  { name: 'Avocado', cal: 365, benefits: 'Healthy fats, fiber, vitamins E & K' },
  { name: 'Chickpeas', cal: 211, benefits: 'Protein, fiber, iron, folate' },
];
const nonVegFoods: FoodItem[] = [
  { name: 'Salmon', cal: 208, benefits: 'Omega‑3s, protein, vitamin D' },
  { name: 'Chicken Thigh', cal: 239, benefits: 'Protein, B6, zinc' },
];
const bothFoods: FoodItem[] = [
  ...vegFoods,
  ...nonVegFoods,
  { name: 'Rice & Beans', cal: 350, benefits: 'Carbs + plant protein, fiber' },
];

const RadioCard: React.FC<any> = (props) => {
  const { getInputProps, getRadioProps } = useRadio(props);
  const input = getInputProps();
  const checkbox = getRadioProps();

  return (
    <Box as="label" style={{ fontSize: '40px', margin: '0px 10px 10px 10px', padding: '10px' }}>
      <input {...input} hidden />
      <Box
        {...checkbox}
        cursor="pointer"
        borderWidth="1px"
        borderRadius="md"
        px={4}
        py={2}
        boxShadow="base"
        _checked={{
          bg: 'teal.500',
          color: 'blue',
          fontStyle: 'extrabold',
          borderColor: 'teal.500',
          fontSize: '45px',
          backgroundColor: 'lightblue',
        }}
        _focus={{ boxShadow: 'outline' }}
      >
        {props.children}
      </Box>
    </Box>
  );
};

const DashboardPage: React.FC = () => {
  const nav = useNavigate();
  const toast = useToast();
  const location = useLocation();
  const { firstName, lastName, email, age, gender } = (location.state as any) || {};

  const [foodType, setFoodType] = useState('');
  const [targetCalories, setTargetCalories] = useState(2000);
  const [days, setDays] = useState<1 | 3>(3);
  const [plans, setPlans] = useState<PlanDay[]>([]);
  const [aiMsg, setAiMsg] = useState('');
  const [feedback, setFeedback] = useState('');
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const recorder = useRef<MediaRecorder | null>(null);
  const chunks = useRef<Blob[]>([]);
  const [recStatus, setRecStatus] = useState<'inactive' | 'recording'>('inactive');

  useEffect(() => {
    setAiMsg(
      targetCalories <= 500
        ? 'AI TIP:📌 Calories too low — may cause fatigue. Consider nutrient-rich foods.\n\n Enables flexible, sustainable nutrition — knowing your calorie needs helps you enjoy favorite foods without guilt while meeting goals.'
        : ''
    );
  }, [targetCalories]);

  const generatePlan = (d: 1 | 3) => {
    if (!foodType || targetCalories <= 0) return;
    if (targetCalories <= 500) {
      toast({ title: 'Calories too low', status: 'warning' });
      return;
    }
    setDays(d);
    const base = targetCalories / d;
    setPlans(
      Array.from({ length: d }).map((_, i) => ({
        day: `Day ${i + 1}`,
        food: `${foodType} Meal`,
        calories: Math.round(base + (i - (d - 1) / 2) * 50),
      }))
    );
  };

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      recorder.current = new MediaRecorder(stream);
      chunks.current = [];
      recorder.current.ondataavailable = (e) => e.data.size && chunks.current.push(e.data);
      recorder.current.onstop = () => {
        setAudioBlob(new Blob(chunks.current, { type: 'audio/webm' }));
        stream.getTracks().forEach((t) => t.stop());
      };
      recorder.current.start();
      setRecStatus('recording');
    } catch {
      toast({ title: 'Mic error', status: 'error' });
    }
  };

  const stopRecording = () => {
    if (recStatus === 'recording' && recorder.current) {
      recorder.current.stop();
      setRecStatus('inactive');
    }
  };

  const options = ['Vegetarian', 'Non‑Vegetarian', 'Both'];
  const { getRootProps, getRadioProps } = useRadioGroup({
    name: 'foodType',
    value: foodType,
    onChange: setFoodType,
  });

  const displayFoods =
    foodType === 'Vegetarian'
      ? vegFoods
      : foodType === 'Non‑Vegetarian'
      ? nonVegFoods
      : foodType === 'Both'
      ? bothFoods
      : [];

  const pieData = plans.map((p) => ({ name: p.day, value: p.calories }));
  const colors = ['#3182CE', '#38A169', '#DD6B20'];

  return (
    <Box bg="gray.100" width="100%" minH="100vh" py={10} px={4} backgroundColor="lightgrey">
      <Container rounded="md" shadow="lg" maxW="md" py={6} px={4}>
        <Text fontSize="45px" fontWeight="bold" mb={4}>
          Hello {firstName}, let's start your food journey! 🎉
        </Text>
        <HStack justify="space-between" mb={4} backgroundImage={`url(${process.env.PUBLIC_URL}https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjd86s3_7U2RW8rYJBWOAmfb59vMhbzsPTEg&s)`} backgroundSize="cover" backgroundPosition="center">
          <Heading fontSize="100px" color="white">🍴 MealMate🍴</Heading>
          <HStack spacing={4}>
            <Menu>
              <MenuButton as={Button} fontSize="40px" colorScheme="blue" bg="lightcoral" color="white">
                Profile
              </MenuButton>
              <Portal>
                <MenuList>
                  {firstName && <MenuItem><strong>First Name:</strong> {firstName}</MenuItem>}
                  {lastName && <MenuItem><strong>Last Name:</strong> {lastName}</MenuItem>}
                  {email && <MenuItem><strong>Email:</strong> {email}</MenuItem>}
                  {age && <MenuItem><strong>Age:</strong> {age}</MenuItem>}
                  {gender && <MenuItem><strong>Gender:</strong> {gender}</MenuItem>}
                  <MenuDivider />
                  <MenuItem style={{fontSize:"40px"}} onClick={() => nav('/profile', {
                    state: { firstName, lastName, email, age, gender }
                  })}>
                    Edit Profile
                  </MenuItem>
                </MenuList>
              </Portal>
            </Menu>
            <Button colorScheme="red" fontSize="35px" bg="lightcoral" color="white" onClick={() => nav('/')}>
              Logout
            </Button>
          </HStack>
        </HStack>

        <VStack spacing={4} align="center">
          <Text fontWeight="bold" fontSize="50px">Choose your food type 🥘</Text>
          <HStack {...getRootProps()}>
            {options.map((value) => (
              <RadioCard key={value} {...getRadioProps({ value })}>
                {value}
              </RadioCard>
            ))}
          </HStack>

          <Input
            fontWeight="semibold"
            fontSize="40px"
            type="number"
            placeholder="Calories/day"
            value={targetCalories}
            onChange={(e) => setTargetCalories(+e.target.value)}
            bg="gray.50"
            w="60%"
          />
          {aiMsg && (
            <Text color="orange.500" fontSize="35px" align="center">
              {aiMsg}
            </Text>
          )}

          <HStack spacing={2}>
            {[1, 3].map((d) => (
              <Button
                key={d}
                margin={20}
                padding={2}
                fontWeight="semibold"
                fontSize="35px"
                colorScheme="teal"
                onClick={() => generatePlan(d as 1 | 3)}
              >
                {d}-Day Plan
              </Button>
            ))}
          </HStack>
        </VStack>

        {displayFoods.length > 0 && (
          <Box mt={4} textAlign="center">
            <Heading fontSize="45px">Recommended {foodType} Foods</Heading>
            {displayFoods.map((f) => (
              <Box
                key={f.name}
                bg="gray.50"
                fontSize="35px"
                p={2}
                m={1}
                rounded="md"
                shadow="sm"
              >
                <Text fontWeight="bold">{f.name}</Text>
                <Text>{f.cal} kcal – {f.benefits}</Text>
              </Box>
            ))}
          </Box>
        )}

        {plans.length > 0 && (
          <Box mt={4} textAlign="center">
            <Heading fontSize="40px">{days}-Day Meal Plan</Heading>
            {plans.map((p) => (
              <Text fontSize="35px" key={p.day}>
                • {p.day}: {p.food} — {p.calories} kcal
              </Text>
            ))}
            <HStack justify="center" mt={1} spacing={10} padding="0 0 0 10px">
              <RePieChart width={450} height={450}>
                <Pie data={pieData} dataKey="value" outerRadius={60}>
                  {pieData.map((_, i) => (
                    <Cell key={i} fill={colors[i % 3]} />
                  ))}
                </Pie>
                <ReTooltip />
              </RePieChart>
              <BarChart width={400} height={400} data={plans}>
                <XAxis dataKey="day" hide />
                <YAxis hide />
                <ReTooltip2 />
                <Bar dataKey="calories" fill="#68D391" />
              </BarChart>
            </HStack>
          </Box>
        )}

        <VStack mt={6} spacing={3}>
          <Heading fontSize="50px">Your Feedback</Heading>
          <HStack>
            <Button
              style={{ fontSize: '35px', margin: '0px 10px', padding: '10px', width: '350px' }}
              colorScheme={recStatus === 'recording' ? 'red' : 'teal'}
              onClick={recStatus === 'recording' ? stopRecording : startRecording}
            >
              {recStatus === 'recording' ? 'Stop Recording 🔕' : 'Start Recording 🎤'}
            </Button>
            {audioBlob && (
              <audio controls src={URL.createObjectURL(audioBlob)} style={{ width: '300px', height: '100px' }} />
            )}
          </HStack>
          <Textarea
            style={{
              fontSize: '25px',
              margin: '0px 10px',
              padding: '10px',
              width: '700px',
              height: '200px',
              borderRadius: '5px',
            }}
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            placeholder="Enter your feedback"
          />
          <Button colorScheme="red" fontSize="35px" bg="black" color="white">
            Submit
          </Button>
        </VStack>

        <Fade in>
          <Box mt={10} textAlign="center" color="gray.600">
            <Text fontSize="30px">“Let food be thy medicine and medicine be thy food.” – Hippocrates</Text>
            <Text fontSize="30px">“Take care of your body. It’s the only place you have to live.” – Jim Rohn</Text>
          </Box>
        </Fade>
      </Container>
    </Box>
  );
};

export default DashboardPage;
