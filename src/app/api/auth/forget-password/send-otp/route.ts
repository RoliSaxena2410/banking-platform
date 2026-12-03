
import { NextResponse } from "next/server";

export async function POST(request: Request){

    try{
        const body = await request.json();
        const phone = body.phone;

        if(!phone){
            return NextResponse.json (
                {message: "Phone Number is required"},
                {status: 400}
            )
        }

        const response = await fetch ("https://api.minimoth.dev/v1/otp/send",{
            method: 'POST',
            headers: {
                "Content-Type": "application/json",
                "x-api-key": process.env.MINIMOTH_API_KEY || ""
            },
            body: JSON.stringify({
                phone: `+91-${phone}`
            })

        })

        const data = await response.json();

        if(!response.ok){
            console.error("Minimoth Error", data)

            return NextResponse.json(
                {message: data.message || "Unable to Send OTP"},
                {status: response.status}
            );
        }

        return NextResponse.json({
            success: true,
            otpid: data.otp_id,
            expiresAt: data.expires_at
        }
          
        )
        
    }
    catch(error){
        console.error("Send OTP error", error);
        return NextResponse.json(
            {message: "Something went wrong while sending OTP"},
            {status: 500}
        )
    }
}