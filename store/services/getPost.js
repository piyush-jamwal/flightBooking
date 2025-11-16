import {createApi, fetchBaseQuery} from '@reduxjs/toolkit/query/react';

export const getPost = createApi({
  reducerPath: 'getPost',
  baseQuery: fetchBaseQuery({baseUrl: 'https://jsonplaceholder.typicode.com/'}),
  //   refetchOnFocus: true,
  keepUnusedDataFor: 30, // this is the time for which the data is kept in the cache
  endpoints: builder => ({
    //  we define the endpoints here
    getPosts: builder.query({
      query: () => 'posts',
      keepUnusedDataFor: 30,
    }), // can also specify for specific endpoint also
    createPost: builder.mutation({
      query: newPost => ({url: 'posts', method: 'POST', body: newPost}),
    }),
  }),
});

export const {useGetPostsQuery, useCreatePostMutation} = getPost;
