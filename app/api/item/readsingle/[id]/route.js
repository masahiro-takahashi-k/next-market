import { NextResponse } from "next/server";
import supabase from "../../../../utils/database";

export async function GET(request, context){
    //入力されたURL情報を取得
    const params = await context.params

    //DB接続、データ取得
    try{
        const {data, error} = await supabase.from("items")
            .select()
            .eq("id", params.id)
            .single() //配列->オブジェクト形式へ変換
        return NextResponse.json({message: "アイテム読み取り成功(シングル)", singleItem: data})
    }catch(err){
        return NextResponse.json({message: `アイテム読み取り失敗(シングル):${err}`})
    }
}