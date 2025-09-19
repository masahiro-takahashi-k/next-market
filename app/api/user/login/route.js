import { NextResponse } from "next/server";
import {SignJWT} from "jose"
import supabase from "../../../utils/database";

export async function POST(request){
    //request取得
    const reqBody = await request.json()

    //supabase dbへ接続
    try{
        //DBからユーザー情報を取得
        const {data, error} = await supabase.from("users")
            .select().eq("email", reqBody.email)
            .single() //配列->オブジェクト形式へ変換
        // console.log(data)

        if(!error){
            //ユーザーデータが存在する場合の処理

            if(reqBody.password === data.password){
                //パスワードが正しい場合の処理
                //Token：シークレットキー生成
                const secretKey = new TextEncoder().encode("next-market-route-handlers")
                const payload = {
                    email: reqBody.email,
                }
                //Token発行
                const token = await new SignJWT(payload)
                    .setProtectedHeader({alg: "HS256"})
                    .setExpirationTime("1d")
                    .sign(secretKey)
                console.log(token)
                return NextResponse.json({message:"ログイン成功", token:token})
            }else{
                //パスワードが間違っている場合の処理
                return NextResponse.json({message:"ログイン失敗：パスワードが間違っています"})
            }
            
        }else{
            //ユーザーデータが存在しない場合の処理
            return NextResponse.json({message:"ログイン失敗：ユーザー登録をしてください"})
        }
        if(error) throw new Error(error.message) //Catchにエラー発生を通知
    }catch(err){
        return NextResponse.json({message:`ログイン失敗:${err}`})
    }       
}