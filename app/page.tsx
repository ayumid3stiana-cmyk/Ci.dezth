"use client"

import { useState } from "react"

export default function Home() {
  const [prompt, setPrompt] = useState("Beberapa anak kucing bermain dengan 1 kotak tisu berwarna putih di lantai, isinya berserakan ekspresi ceria, pencahayaan terang dan suasana gembira.")
  const [videoUrl, setVideoUrl] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [progress, setProgress] = useState("")

  const generateVideo = async () => {
    setLoading(true)
    setError(null)
    setVideoUrl(null)
    setProgress("Memulai proses pembuatan video...")

    try {
      setProgress("Mengirim permintaan ke AI...")
      const response = await fetch("/api/generate-video", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt }),
      })

      if (!response.ok) {
        throw new Error("Gagal membuat video")
      }

      const data = await response.json()
      
      if (data.error) {
        throw new Error(data.error)
      }

      setProgress("Video berhasil dibuat!")
      setVideoUrl(data.videoUrl)
    } catch (err) {
      setError(err instanceof Error ? err.message : "Terjadi kesalahan")
      setProgress("")
    } finally {
      setLoading(false)
    }
  }

  const downloadVideo = () => {
    if (videoUrl) {
      const link = document.createElement("a")
      link.href = videoUrl
      link.download = "video-kucing.mp4"
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50">
      <div className="container mx-auto px-4 py-12">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-gray-900 mb-4">
              Video Generator AI
            </h1>
            <p className="text-xl text-gray-600">
              Buat video berkualitas tinggi dari deskripsi teks
            </p>
          </div>

          {/* Main Card */}
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
            {/* Input Section */}
            <div className="mb-8">
              <label htmlFor="prompt" className="block text-lg font-semibold text-gray-800 mb-3">
                Deskripsi Video
              </label>
              <textarea
                id="prompt"
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:outline-none transition-colors resize-none text-gray-800"
                rows={5}
                placeholder="Masukkan deskripsi video yang ingin Anda buat..."
              />
            </div>

            {/* Generate Button */}
            <button
              onClick={generateVideo}
              disabled={loading || !prompt.trim()}
              className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold py-4 px-6 rounded-xl hover:from-purple-700 hover:to-pink-700 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-3">
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                      fill="none"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    />
                  </svg>
                  Membuat Video...
                </span>
              ) : (
                "Buat Video"
              )}
            </button>

            {/* Progress Message */}
            {progress && (
              <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <p className="text-blue-800 text-center font-medium">{progress}</p>
              </div>
            )}

            {/* Error Message */}
            {error && (
              <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
                <p className="text-red-800 text-center font-medium">{error}</p>
              </div>
            )}
          </div>

          {/* Video Preview Section */}
          {videoUrl && (
            <div className="bg-white rounded-2xl shadow-xl p-8 animate-fade-in">
              <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
                Video Anda Siap!
              </h2>
              
              <div className="mb-6 rounded-xl overflow-hidden bg-black">
                <video
                  src={videoUrl}
                  controls
                  className="w-full"
                  autoPlay
                  loop
                >
                  Browser Anda tidak mendukung video tag.
                </video>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={downloadVideo}
                  className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 text-white font-semibold py-3 px-6 rounded-xl hover:from-green-700 hover:to-emerald-700 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  Download Video
                </button>
                <button
                  onClick={() => {
                    setVideoUrl(null)
                    setProgress("")
                  }}
                  className="flex-1 bg-gray-200 text-gray-800 font-semibold py-3 px-6 rounded-xl hover:bg-gray-300 transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98]"
                >
                  Buat Video Baru
                </button>
              </div>
            </div>
          )}

          {/* Info Section */}
          <div className="mt-8 bg-white/50 backdrop-blur rounded-xl p-6">
            <h3 className="text-lg font-semibold text-gray-800 mb-3">
              Tips untuk hasil terbaik:
            </h3>
            <ul className="space-y-2 text-gray-700">
              <li className="flex items-start gap-2">
                <span className="text-purple-600 font-bold">•</span>
                <span>Gunakan deskripsi yang detail dan spesifik</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 font-bold">•</span>
                <span>Sebutkan pencahayaan, suasana, dan ekspresi yang diinginkan</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-purple-600 font-bold">•</span>
                <span>Proses pembuatan video membutuhkan waktu beberapa menit</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
