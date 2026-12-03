import { NextResponse } from "next/server";

export async function POST(request: Request){

    const body = await request.json();

    const {phone, otp} = body

    if(!otp || !phone){
        return NextResponse.json(
            {message: "Phone Number or OTP cannot be empty"},
            {status: 400}
        )
    }

    try{
        const response = await fetch("https://api.minimoth.dev/v1/otp/verify",{
             method: 'POST',
             headers:{
                "Content-Type": "application/json",
                "x-api-key": process.env.MINIMOTH_API_KEY || ""
             },
             body:JSON.stringify({
                 phone: `+91-${phone}`,
                 code: otp
             })
        })

        const data = await response.json()

        if(!response.ok){
            console.error("Minimoth Error:", data)
           return  NextResponse.json(
                 {message:  data.message ||  "Unable to Verify"  },
                 {status:response.status}
            )
        }

        return  NextResponse.json(
                  {success: true,
                    message: "OTP Verified Successfully",
                    identity_id: data.identity_id
                    }
            )


    }
    catch(error){
            console.error("Something went wrong:", error);
            return NextResponse.json(
                {message:   "Something went wrong" },
                {status:500}
            )
    }
}