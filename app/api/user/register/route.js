import { NextResponse } from "next/server";
import supabase from "../../../utils/database";

export async function POST(request){
    //request取得
    const reqBody = await request.json()

    //supabase dbへ書き込み
    try{
        //itemsテーブルにデータを書き込む。エラーが発生したらerrorに格納
        const {error} = await supabase.from("users").insert(reqBody)
        // console.log(error)
        if(error) throw new Error(error.message) //Catchにエラー発生を通知
        return NextResponse.json({message:"ユーザー登録成功"})
    }catch(err){
        return NextResponse.json({message:`ユーザー登録失敗:${err}`})
    }        

}