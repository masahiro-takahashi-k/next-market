import { NextResponse } from "next/server"
import { jwtVerify } from "jose"

export async function middleware(request){

    // const token = "eyJhbGciOiJIUzI1NiJ9.eyJlbWFpbCI6InVzZXIxQGdtYWlsLmNvbSIsImV4cCI6MTc1ODA3Mjk1OX0.NqSrSVf4ezJuRqo_Hggt3bBe0Wdq3DM5tbHQy6je2ow"

    const token = await request.headers.get("Authorization")?.split(" ")[1]

    if(!token){
        return NextResponse.json({message: "トークンがありません"})
    }

    try{
        //シークレットキー：ログイン時に使ったものと同じものを指定
        const secretKey = new TextEncoder().encode("next-market-route-handlers")
        //Tokenの判定
        const decodedJwt = await jwtVerify(token, secretKey)
        console.log("decodedJwt:", decodedJwt)
        
        return NextResponse.next()
    }catch{
        return NextResponse.json({message: "トークンが正しくないので、ログインしてください"})
    }

    return NextResponse.next()
}

//適用範囲を制限
export const config = {
    matcher: ["/api/item/create", "/api/item/update/:path*", "/api/item/delete/:path*"],
}