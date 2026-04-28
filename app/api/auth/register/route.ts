import { NextRequest,NextResponse } from "next/server";
import { connectionToDatabase } from "@/lib/db";
import User from "@/app/test/models/User";

export async function POST(request: NextRequest){
    try {
        const {email,password} = await request.json()

        if(!email || !password){
            return NextResponse.json(
                {
                    error: "Email and password are required"
                },
                
                {status:400}
            )
        }
        await connectionToDatabase()

        const existingUser = await User.findOne({email})

        if(existingUser){
            return NextResponse.json(
                {
                    error: "Email and password are required"
                },
                
                {status:400}
            )
        }

        await User.create({
            email,
            password
        })
        return NextResponse.json(
                {
                    message: "Email and password are required"
                },
                
                {status:201}
            )



    } catch (error) {
        return NextResponse.json(
                {
                    error: "Failed to register user"
                },
                
                {status:500}
         )
    }

}