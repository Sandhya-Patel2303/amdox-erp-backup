import api from "./api";

export const getEmployees = async () => {

try{

const response = await api.get("/hr/employees");

return response.data.data || [];

}
catch(error){

console.log(error);

return [];

}

};

export const createEmployee = async(employeeData)=>{

const response=await api.post(
"/hr/employees",
employeeData
);

return response.data;

};

export const updateEmployee=async(id,employeeData)=>{

const response=await api.patch(
`/hr/employees/${id}`,
employeeData
);

return response.data;

};

export const deleteEmployee=async(id)=>{

const response=await api.delete(
`/hr/employees/${id}`
);

return response.data;

};