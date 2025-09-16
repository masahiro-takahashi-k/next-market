import { NextResponse } from "next/server";
import supabase from "../../../../utils/database";

export async function PUT(request, context){
    
    //request取得・・修正済みデータを受け取る
    const reqBody = await request.json()

    //入力されたURL情報を取得・・アイテム指定
    const params = await context.params  

    //DB接続
    try{
        //ユーザー判定
        const {data, error} = await supabase.from("items")
            .select()
            .eq("id", params.id)
            .single()
        if(error) throw new Error(error.message)

        if(data.email === reqBody.email){
        //アイテムのupdate
            const {error} = await supabase.from("items")
                .update(reqBody)
                .eq("id", params.id)
            if(error) throw new Error(error.message)
            return NextResponse.json({message: "アイテム編集成功"})

        }else{
            return NextResponse.json({message: "他の人が作成したアイテムです"})
        }

    }catch(err){
        return NextResponse.json({message: `アイテム編集失敗:${err}`})
    }
}