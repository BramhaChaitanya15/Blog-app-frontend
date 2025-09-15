import { myAxios, privateAxios } from "./helper";

export const signup = (user) => {
    return myAxios.post('/auth/register', user).then((response) => response.data);
};

export const login = (loginCredentials) => {
    return myAxios.post('/auth/login', loginCredentials).then((response) => response.data);
};

//get single user
export const getUser = (userId) => { return myAxios.get(`/user/${userId}`).then((response) => response.data); };

//update user
export const updateUser = (userId, user) => { return privateAxios.put(`/user/${userId}`, user).then((response) => response.data); };

//add user profile image
export const uploadUserImage = (image, userId) => {
    let formData = new FormData();
    formData.append("image", image);
    return privateAxios.post(`/user/image/upload/${userId}`, formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    }).then((response) => response.data);
};