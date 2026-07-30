import { supabase } from "../lib/supabase"

export interface Post {
    id: number
    title: string
    content: string
    created_at: string
}

export const getPosts = async (): Promise<Post[]> => {
    const { data, error } = await supabase
        .from('posts')
        .select('*')
        .order('created_at', { ascending: false })

    if (error) throw error
    return data || []
}

export const getPost = async (id: number): Promise<Post> => {
    const { data, error } = await supabase
        .from('posts')
        .select('*')
        .eq('id', id) // select * from where id = 1
        .single()

    if (error) throw error
    return data
}

export const createPost = async (newPost: Omit<Post, 'id' | 'created_at'>): Promise<Post> => {
    const { data, error } = await supabase
        .from('posts')
        .insert([newPost])
        .select()
        .single()

    if (error) throw error
    return data
}

// export const getPosts = async (): Promise<Post[]> => {
//   const response = await fetch('https://crxjfweeioicdrtvejwq.supabase.co/rest/v1/posts', {
//     method: 'GET',
//     headers: {
//       'Content-Type': 'application/json',
//     },
//   })

//   if (!response.ok) {
//     throw new Error('Failed to fetch posts')
//   }

//   const data = await response.json()
//   return data
// }