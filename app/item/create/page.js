"use client"
import { useState } from "react"
import { useRouter } from "next/navigation"
import useAuth from "../../utils/useAuth"
import ImgInput from "../../components/imgInput"

const CreateItem = () => {
    const [title, setTitle] = useState("")
    const [price, setPrice] = useState("")
    const [image, setImage] = useState("")
    const [description, setDescription] = useState("")

    const router = useRouter()  //アイテム作成後にトップページへ移動するために使用
    
    const loginUserEmail = useAuth()  //認証：useAuth用
    // console.log(loginUserEmail)

    const handleSubmit = async(e) => {
        e.preventDefault() //送信後のリロード防止
        try{
            const response = await fetch(`${process.env.NEXT_PUBLIC_URL}/api/item/create`,{
              method: "POST",
              headers: {
                "Accept": "application/json",
                "Content-Type": "application/json",
                "Authorization": `Bearer ${localStorage.getItem("token")}`
              },
              body: JSON.stringify({
                title: title,
                price: price,
                image: image,
                description: description,
                email: loginUserEmail  //ユーザログイン状態をフロント側で判定した際に取得(useAuth)
              })
            })
            const jsonData = await response.json()
            alert(jsonData.message)
            router.push("/")   //アイテム作成後にトップページへ移動
        }catch{
            alert("アイテム作成失敗")
        }
    }

    if(loginUserEmail){ //ログインユーザーのアドレスがある場合だけ作成ページを表示
        return(
            <div>
                <h1 className="page-title">アイテム作成</h1>
                    <ImgInput setImage={setImage}/>
                    <form onSubmit={handleSubmit}>
                        <input value={title} onChange={(e) => setTitle(e.target.value)} type="text" name="title" placeholder="アイテム名" required/>
                        <input value={price} onChange={(e) => setPrice(e.target.value)} type="text" name="price" placeholder="価格" required/>
                        <input value={image} onChange={(e) => setImage(e.target.value)} type="text" name="image" placeholder="画像" required/>
                        <textarea value={description} onChange={(e) => setDescription(e.target.value)} name="description" rows={15} placeholder="商品説明" required></textarea>
                        <button>作成</button>
                    </form>
            </div>
        )
    }

}

export default CreateItem