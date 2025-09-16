import { NextResponse } from "next/server";
import supabase from "../../../../utils/database";

export async function DELETE(request, context){

    //request取得・・ユーザー情報の受け取り、判定用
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
        //アイテムのdelete
            const {error} = await supabase.from("items")
                .delete()
                .eq("id", params.id)
            if(error) throw new Error(error.message)
            return NextResponse.json({message: "アイテム削除成功"})
        }else{
            return NextResponse.json({message: "他の人が作成したアイテムです"})
        }

    }catch(err){
        return NextResponse.json({message: `アイテム削除失敗:${err}`})
    }
}