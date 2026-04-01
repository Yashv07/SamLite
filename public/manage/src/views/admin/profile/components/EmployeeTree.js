// import React from 'react';
// import { Box, Flex, Text, Avatar } from '@chakra-ui/react';
// const EmployeeCard = ({ employee }) => {
  
//   const namesWithoutAvatars = ['Software Development','departments','data','development','management'];

//   const shouldHideAvatar = 
//     namesWithoutAvatars.includes(employee.name.toLowerCase());

//   const customBoxes = ['Software Development','departments','data','development','management']; 
  
//   const fixCustomBoxes = 
//     customBoxes.includes(employee.name.toLowerCase());


//   return (
    
//     <Box
//       bg="#FCF8F5"
//       border="1px solid"
//       borderColor="#D9C6B5"
//       borderRadius="md"
//       p={2}
//       textAlign="center"
//       w="relative"
//       boxShadow="sm"
//       position="relative"
//       // zIndex={relative}
//     >
      
//       {!shouldHideAvatar && (
//         <Avatar
//           size="xs"
//           src={employee.image_url || ''}
//           name={employee.name}
//           mb={1}
//           border="1px solid"
//           borderColor="gray.200"
//         />
//       )}
      
//       <Text
//         fontSize="10px"
//         textTransform="uppercase"
//         color="gray.500"
//         letterSpacing="0.5px"
//         fontWeight="bold"
//         mb={0.5}
//       >
//         {employee.role}
//       </Text>
//       <Text 
//         fontWeight="extrabold" 
//         fontSize="sm"
//         color="#2D1A10"
//         lineHeight="short"
//       >
//         {employee.name}
//       </Text>
//     </Box> 
//   );
// };

// const EmployeeNode = ({ employee }) => {
//   const hasChildren = employee.children && employee.children.length > 0;

//   return (
//     <Flex direction="column" align="center" position="relative">
//       <EmployeeCard employee={employee} />

//       {hasChildren && (
//         <>
//           {/* Vertical line */}
//           <Box w="2px" h="32px" bg="#A08C7D" mt={0} />

//           {/* Container for children */}
//           <Flex position="relative" pt={8} justifyContent="center" w="100%">
            
//             {employee.children.map((child, index) => {
//               // Track where this child sits in the row
//               const isFirst = index === 0;
//               const isLast = index === employee.children.length - 1;
//               const isOnly = employee.children.length === 1;

//               return (
//                 <Box key={child.id} position="relative" px={4} display="flex" justifyContent="center">
                  
//                   {/* Horizontal Line */}
//                   {!isOnly && (
//                     <Box
//                       position="absolute"
//                       top="-32px"
//                       // First child's line starts at the center. Others start at the far left edge.
//                       left={isFirst ? '50%' : '0'}
//                       // Last child's line ends at the center. Others end at the far right edge.
//                       right={isLast ? '50%' : '0'}
//                       h="2px"
//                       bg="#A08C7D"
//                     />
//                   )}

//                   {/* Vertical line connecting horizontal bar down to the child card */}
//                   <Box
//                     w="2px"
//                     h="32px"
//                     bg="#A08C7D"
//                     position="absolute"
//                     top="-32px"
//                     left="50%"
//                     transform="translateX(-50%)"
//                   />
                  
//                   <EmployeeNode employee={child} />
//                 </Box>
//               );
//             })}
//           </Flex>
//         </>
//       )}
//     </Flex>
//   );
// };

// const EmployeeTree = ({ data }) => {
//   console.log("EmployeeTree received:", data);
//   if (!data) return null;

//   return (
//     <Box p={10} overflowX="auto" w="100%" display="flex" flexDirection="column" alignItems="center">
      
//       <EmployeeNode employee={data} />
//     </Box>
//   );

  
// };

// export default EmployeeTree;

