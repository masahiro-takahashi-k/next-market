import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { jwtVerify } from "jose"

const useAuth = () => {

    //編集、削除ページにデータを渡すためにstate用意
    const [loginUserEmail, setLoginUserEmail] = useState("")
    
    const router = useRouter()

    //ページ表示の前に行いたい処理：useEffect使用
    useEffect(() => {
        const checkToken = async() => {
            const token = localStorage.getItem("token")

            //トークンが無ければログインページへ
            if(!token){
                router.push("/user/login")
            }

            //トークンが有効か判定
            try{
                const secretKey = new TextEncoder().encode("next-market-route-handlers")
                const decodedJwt = await jwtVerify(token, secretKey)
                //docededJwtの中にはpayload＋メールアドレスあり->stateへ書き込み
                setLoginUserEmail(decodedJwt.payload.email)
            }catch(error){
                router.push("/user/login")
            }
        }
        checkToken()
    }, [router])
    return loginUserEmail
}

export default useAuth