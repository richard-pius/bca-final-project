import { commonAPI } from "./commonAPI";
import { server_URL } from "./server_URL";

export const addstudent = async (Student) => {
    return await commonAPI(
        'POST', `${server_URL}/api/student`, Student
    );
};

export const getStudents = async () => {
    return await commonAPI(
        'GET', `${server_URL}/api/student`, ""
    );
};
