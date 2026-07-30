import { useQuery } from "@tanstack/react-query"
import { getPost } from "../api/posts"
import { useParams } from "react-router-dom"

export default function PostDetailPage() {
    const { id } = useParams()
    const { data: post, isLoading, error } = useQuery({
        queryKey: ['post', id],
        queryFn: () => getPost(Number(id))
    })

    if (isLoading) return <div>로딩 중...</div>
    if (error) return <div>게시글을 찾을 수 없습니다.</div>

    if (!post) return <div>게시글을 찾을 수 없습니다.</div>

    return (
        <>
            <h1>{post.title}</h1>
            <p>{new Date(post.created_at).toLocaleDateString()}</p>
            <div>{post?.content}</div>
        </>
    )
}