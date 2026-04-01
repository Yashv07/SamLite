import React, { useEffect, useState } from "react";
import { Tree, TreeNode } from "react-organizational-chart";
import httpInjectorService from 'services/http-injector.service';

const Teams = () => {
  const [companyData, setCompanyData] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchTeamData();
  }, []);

  const fetchTeamData = async () => {
    try {
      const response = await httpInjectorService.getTeamsDirectory();

      const treeData = transformApiToTree(response.data);

      setCompanyData(treeData);
    } catch (err) {
      setError(err.message || "Failed to fetch team data");
    }
  };

  const transformApiToTree = (apiData) => {
    return {
      name: apiData.Organization,
      children: apiData.Departments.map((dept) => ({
        name: dept.Department,
        children: dept.Dept_Manager.map((manager) => ({
          name: manager.Manager,
          children: manager.employee_details.map((emp) => ({
            name: emp.name,
            id: emp.id,
            role: emp.role
          }))
        }))
      }))
    };
  };

  const renderTree = (node) => (
    <TreeNode
      label={
        <div className="node">
          <div>{node.name}</div>
          {node.role && <div className="role">{node.role}</div>}
        </div>
      }
    >
      {node.children &&
        node.children.map((child, i) => (
          <React.Fragment key={i}>{renderTree(child)}</React.Fragment>
        ))}
    </TreeNode>
  );

  if (error) return <div>{error}</div>;
  if (!companyData) return <div>Loading...</div>;

  return (
    <>
      <style>
        {`
        .tree-container{
          display:flex;
          justify-content:center;
          padding:40px;
          overflow-x:auto;
        }

        .node{
          border:2px;
          border-color:#805AD5;
          border-radius:10px;
          padding:10px 16px;
          background:white;
          text-align:center;
          min-width:120px;
          font-weight:500;
        }

        .role{
          font-size:12px;
          color:gray;
          margin-top:4px;
        }

        .root{
          font-weight:bold;
          background:#f5f5f5;
        }
        `}
      </style>

      <div className="tree-container">
        <Tree label={<div className="node root">{companyData.name}</div>}>
          {companyData.children.map((child, i) => (
            <React.Fragment key={i}>{renderTree(child)}</React.Fragment>
          ))}
        </Tree>
      </div>
    </>
  );
};

export default Teams;





// import React, { useState, useEffect } from 'react';
// import { Box, Heading } from '@chakra-ui/react';
// import EmployeeTree from './EmployeeTree';
// import httpInjectorService from 'services/http-injector.service';

// // import SkeletonWithLoaders from 'components/common/Spinner';

// // Teams UI
// const Teams = () => {
//   const [companyData, setCompanyData] = useState(null);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchTeamData = async () => {
//       try {
//         const response = await httpInjectorService.getTeamsDirectory();
//         console.log('Teams Directory Response:', response.data);
//       } catch (err) {
//         setError(err.message || 'Failed to fetch team data');
//       }
//     }

//     const Data = {
//   name: "DEPARTMENTS",
//   children: [
//     {
//       name: "DATA",
//       children: [
//         {
//           id: 1,
//           name: "Sai Herekar",
//           role: "Manager",
//           children: [
//             { id: 156, name: "Prajwal Wadikar", role: "Team lead" },
//           ],
//         },
//         {
//           id: 2,
//           name: "nubax admin",
//           role: "Manager",
//           children: [
//             { id: 156, name: "Prajwal Wadikar", role: "Team lead" },
//           ],
//         },
//         {
//           id: 3,
//           name: "No Manager",
//           role: "Manager",
//           children: [
//             { id: 256, name: "Harshit Patil", role: "sr developer" },
//             { id: 205, name: "kiyan p", role: "jr developer" },
//             { id: 269, name: "Rahul test", role: "jr developer" },
//           ],
//         },
//       ],
//     },

//     {
//       name: "DEVELOPMENT",
//       children: [
//         {
//           id: 4,
//           name: "shubham chavan",
//           role: "Manager",
//           children: [
//             { id: 181, name: "rohit sharma", role: "jr developer" },
//             { id: 265, name: "shradha", role: "front end developer" },
//           ],
//         },
//         {
//           id: 5,
//           name: "Sai Herekar",
//           role: "Manager",
//           children: [
//             { id: 265, name: "shradha", role: "front end developer" },
//             { id: 263, name: "Mr.Tushar", role: "dev" },
//           ],
//         },
//         {
//           id: 6,
//           name: "Prajwal Wadikar",
//           role: "Manager",
//           children: [
//             { id: 191, name: "Sohan j", role: "front end developer" },
//           ],
//         },
//         {
//           id: 7,
//           name: "radhika patil",
//           role: "Manager",
//           children: [
//             { id: 233, name: "Arya Bhatkande", role: "jr developer" },
//             { id: 181, name: "rohit sharma", role: "jr developer" },
//             { id: 191, name: "Sohan j", role: "front end developer" },
//           ],
//         },
//         {
//           id: 8,
//           name: "radhika sawant",
//           role: "Manager",
//           children: [
//             { id: 209, name: "Anil", role: "Team lead" },
//             { id: 262, name: "mahadev j", role: "jr developer" },
//             { id: 263, name: "Mr.Tushar", role: "dev" },
//           ],
//         },
//         {
//           id: 9,
//           name: "Anil",
//           role: "Manager",
//           children: [
//             { id: 159, name: "apoorva megulkar", role: "jr developer" },
//             { id: 262, name: "mahadev j", role: "jr developer" },
//             { id: 157, name: "Sai herekar", role: "Team lead" },
//           ],
//         },
//         {
//           id: 10,
//           name: "sanvi jadhav",
//           role: "Manager",
//           children: [
//             { id: 159, name: "apoorva megulkar", role: "jr developer" },
//           ],
//         },
//         {
//           id: 11,
//           name: "rohit sharma",
//           role: "Manager",
//           children: [
//             { id: 189, name: "radhika patil", role: "Intern" },
//           ],
//         },
//         {
//           id: 12,
//           name: "nubax admin",
//           role: "Manager",
//           children: [
//             { id: 157, name: "Sai herekar", role: "Team lead" },
//           ],
//         },
//         {
//           id: 13,
//           name: "No Manager",
//           role: "Manager",
//           children: [
//             { id: 196, name: "aditya d", role: "Intern" },
//             { id: 187, name: "virat k", role: "jr developer" },
//           ],
//         },
//       ],
//     },

//     {
//       name: "MANAGEMENT",
//       children: [
//         {
//           id: 14,
//           name: "geeta sharma",
//           role: "Manager",
//           children: [
//             { id: 201, name: "radhika sawant", role: "manager" },
//           ],
//         },
//         {
//           id: 15,
//           name: "sanvi jadhav",
//           role: "Manager",
//           children: [
//             { id: 201, name: "radhika sawant", role: "manager" },
//           ],
//         },
//         {
//           id: 16,
//           name: "No Manager",
//           role: "Manager",
//           children: [
//             { id: 203, name: "geeta sharma", role: "Product manager" },
//             { id: 202, name: "meera sharma", role: "Product manager" },
//             { id: 264, name: "new admin", role: "Product manager" },
//             { id: 207, name: "nubax admin", role: "Product manager" },
//             { id: 208, name: "Pooja sawant", role: "Product manager" },
//             { id: 192, name: "Reva K", role: "Intern" },
//             { id: 198, name: "sanvi jadhav", role: "Intern" },
//           ],
//         },
//       ],
//     },

//     {
//       name: "SOFTWARE DEVELOPMENT",
//       children: [
//         {
//           id: 17,
//           name: "radhika sawant",
//           role: "Manager",
//           children: [
//             { id: 165, name: "nubax admin", role: "CEO" },
//           ],
//         },
//         {
//           id: 18,
//           name: "mahadev j",
//           role: "Manager",
//           children: [
//             { id: 158, name: "radhika sawant", role: "front end developer" },
//           ],
//         },
//         {
//           id: 19,
//           name: "Reva K",
//           role: "Manager",
//           children: [
//             { id: 158, name: "radhika sawant", role: "front end developer" },
//           ],
//         },
//         {
//           id: 20,
//           name: "No Manager",
//           role: "Manager",
//           children: [
//             { id: 268, name: "shradha kurangi", role: "front end developer" },
//           ],
//         },
//       ],
//     },
//   ],
// };

//     setCompanyData(Data);
//     fetchTeamData();
//   }, []);

//   return (
//     <Box p={5} minHeight="100vh" bg="gray.50">
//       {/* <Heading as="h1" size="lg" mb={6} textAlign="center" color="gray.700">
//         Teams
//       </Heading> */}

//       <Box
//         display="flex"
//         justifyContent="center"
//         alignItems="center"
//         flexDirection="column"
//         w="100%"
//       >
        
//       <EmployeeTree data={companyData} />
//       </Box>
//     </Box>
//   );
// };

// export default Teams;

