import { NextRequest, NextResponse } from "next/server"
import Replicate from "replicate"

export async function POST(request: NextRequest) {
  try {
    const { prompt } = await request.json()

    if (!prompt) {
      return NextResponse.json(
        { error: "Prompt diperlukan" },
        { status: 400 }
      )
    }

    // Check if API token is available
    const apiToken = process.env.REPLICATE_API_TOKEN

    if (!apiToken) {
      // Return a demo video URL if no API token is configured
      console.log("No REPLICATE_API_TOKEN found, returning demo video")
      
      // Simulate processing time
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      return NextResponse.json({
        videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
        message: "Demo mode: Menggunakan video contoh. Tambahkan REPLICATE_API_TOKEN untuk menggunakan AI generation."
      })
    }

    const replicate = new Replicate({
      auth: apiToken,
    })

    // Using a text-to-video model from Replicate
    // You can change this to other models like "stability-ai/stable-video-diffusion"
    const output = await replicate.run(
      "anotherjesse/zeroscope-v2-xl:9f747673945c62801b13b84701c783929c0ee784e4748ec062204894dda1a351",
      {
        input: {
          prompt: prompt,
          num_frames: 24,
          num_inference_steps: 50,
        }
      }
    ) as unknown as string

    return NextResponse.json({ videoUrl: output })
  } catch (error) {
    console.error("Error generating video:", error)
    
    // Return demo video on error
    return NextResponse.json({
      videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
      message: "Terjadi kesalahan, menampilkan video demo."
    })
  }
}
