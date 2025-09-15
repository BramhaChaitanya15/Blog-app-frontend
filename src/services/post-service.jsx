import { myAxios, privateAxios } from "./helper";

//create post function
export const createPost = (postData) => {
    return privateAxios.post(`/user/${postData.userId}/category/${postData.categoryId}/posts`, postData).then((response) => response.data);
};

//get all posts
export const getAllPosts = (pageNumber, pageSize, sortDir) => {
    return myAxios.get(`/posts?pageNumber=${pageNumber}&pageSize=${pageSize}&sortBy=addedDate&sortDir=${sortDir}`).then((response) => response.data);
};

//load single post by id
export const getPostById = (postId) => {
    return myAxios.get('/posts/' + postId).then((response) => response.data);
};

// create comment
export const createComment = (comment, postId, userId) => {
    return privateAxios.post(`/post/${postId}/user/${userId}/comment`, comment);
};

// upload image for post
export const uploadPostImage = (image, postId) => {
    let formData = new FormData();
    formData.append("image", image);
    return privateAxios.post(`/posts/image/upload/${postId}`, formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    }).then((response) => response.data);
};

//get category wise posts
export const loadPostCategoryWise = (categoryId, pageNumber, pageSize) => {
    return myAxios.get(`/category/${categoryId}/posts?pageNumber=${pageNumber}&pageSize=${pageSize}`).then((response) => response.data);
}

//get post user wise
export function loadPostUserWise(userId, pageNumber, pageSize) {
    return privateAxios.get(`/user/${userId}/posts?pageNumber=${pageNumber}&pageSize=${pageSize}`).then((response) => response.data);
}

//delete post
export function deletePostService(postId) {
    return privateAxios.delete(`/posts/${postId}`).then((response) => response.data);
}

//update post
export function doUpdatePost(post, postId) {
    return privateAxios.put(`/posts/${postId}`, post).then((response) => response.data);
}
