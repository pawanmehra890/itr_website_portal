"use client"

import { useState, useRef, useEffect } from "react"
import { Play, Pause, X } from "lucide-react"

export default function FullGalleryPage() {
  const [selectedItem, setSelectedItem] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const openModal = (item) => {
    setSelectedItem(item)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setSelectedItem(null)
  }

  // Handle escape key to close modal
  const handleKeyDown = (e) => {
    if (e.key === 'Escape' && isModalOpen) {
      closeModal()
    }
  }

  // Add event listener for escape key
  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isModalOpen])

  return (
    <div className="min-h-screen py-12 px-4 md:px-6 lg:px-8 bg-gray-50 mt-[50px]">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold textblue mb-4">Our Service Gallery</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Browse through our comprehensive range of income tax return filing services designed for individuals and
            businesses.
          </p>
        </div>

        {/* Gallery Grid - Show All Items */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4  gap-[10px]">
          {galleryItems.map((item, index) => (
            <div key={index} className="gallery-item">
              <div
                className="relative w-full h-64 overflow-hidden rounded-lg shadow-md group cursor-pointer"
                onClick={() => openModal(item)}
              >
                {item.isVideo ? (
                  <VideoPlayer video={item} />
                ) : (
                  <ImageItem image={item} className="mt-2" />
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && selectedItem && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <div className="relative max-w-4xl max-h-[90vh] w-full">
            {/* Close Button */}
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 z-10 bg-white/20 hover:bg-white/30 text-white rounded-full p-2 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            {/* Modal Content */}
            <div className="bg-white rounded-lg overflow-hidden">
              {selectedItem.isVideo ? (
                <ModalVideoPlayer video={selectedItem} />
              ) : (
                <ModalImageItem image={selectedItem} />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// Video Player Component
function VideoPlayer({ video }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const videoRef = useRef(null)

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  return (
    <div className="relative w-full h-full">
      <video
        ref={videoRef}
        src={video.videoUrl}
        className="w-full h-full object-contain bg-gray-100"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        loop
        muted
      />

      {/* Play/Pause Overlay */}
      <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <button
          onClick={togglePlay}
          className="bg-white/90 rounded-full p-3 hover:bg-white transition-colors"
        >
          {isPlaying ? (
            <Pause className="w-8 h-8 text-teal-600" />
          ) : (
            <Play className="w-8 h-8 text-teal-600" />
          )}
        </button>
      </div>

      {/* Video Title */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
        <h3 className="text-white font-semibold text-sm">{video.title}</h3>
      </div>
    </div>
  )
}

// Image Item Component
function ImageItem({ image }) {
  return (
    <div className="relative w-full h-full">
      <img
        src={image.imageUrl}
        alt={image.title}
        className="w-full h-full object-contain bg-gray-100 transition-transform duration-500 group-hover:scale-110"
      />

      {/* Image Title */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
        <h3 className="text-white font-semibold text-sm">{image.title}</h3>
      </div>
    </div>
  )
}

// Modal Video Player Component
function ModalVideoPlayer({ video }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const videoRef = useRef(null)

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause()
      } else {
        videoRef.current.play()
      }
      setIsPlaying(!isPlaying)
    }
  }

  return (
    <div className="relative">
      <video
        ref={videoRef}
        src={video.videoUrl}
        className="w-full max-h-[70vh] object-contain bg-black"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        loop
        muted
        autoPlay
      />

      {/* Play/Pause Overlay */}
      <div className="absolute inset-0 flex items-center justify-center">
        <button
          onClick={togglePlay}
          className="bg-white/20 hover:bg-white/30 rounded-full p-4 transition-colors"
        >
          {isPlaying ? (
            <Pause className="w-12 h-12 text-white" />
          ) : (
            <Play className="w-12 h-12 text-white" />
          )}
        </button>
      </div>

      {/* Video Title */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
        <h3 className="text-white font-semibold text-xl">{video.title}</h3>
      </div>
    </div>
  )
}

// Modal Image Item Component
function ModalImageItem({ image }) {
  return (
    <div className="relative">
      <img
        src={image.imageUrl}
        alt={image.title}
        className="w-full max-h-[70vh] object-contain bg-gray-100"
      />

      {/* Image Title */}
      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
        <h3 className="text-white font-semibold text-xl">{image.title}</h3>
      </div>
    </div>
  )
}

// Gallery items data with actual images and videos
const galleryItems = [
  {
    title: "Tax Filing Process",
    imageUrl: "/gallery/524809360_122131210664899452_1395736127526467805_n.jpg",
    category: "Process",
  },
  {
    title: "Team Meeting",
    imageUrl: "/gallery/525162180_122131597118899452_292917200605023465_n.jpg",
    category: "Team",
  },
  {
    title: "Office Setup",
    imageUrl: "/gallery/525335314_122131569872899452_9101277480298790642_n.jpg",
    category: "Office",
  },
  {
    title: "Client Consultation",
    imageUrl: "/gallery/525981554_122131570388899452_5605363466990961374_n.jpg",
    category: "Consultation",
  },
  {
    title: "Document Processing",
    imageUrl: "/gallery/526193671_122132415074899452_3085442566499800403_n.jpg",
    category: "Process",
  },
  {
    title: "Tax Filing Video 1",
    videoUrl: "/gallery/AQMeMOKVUZfZtvealL_lqNIUUx1jVTc-nEGKmihU9dnd1OsuBPd9PhAsJACzTUP-lqfw9Xkttk1p3tgiZOH7RGLH.mp4",
    category: "Video",
    isVideo: true,
  },
  {
    title: "Tax Filing Video 2",
    videoUrl: "/gallery/AQMRgOXSetrx4ksFONKYu_1TyKeO-OQssjSLaic9kAwnjBzgwu0dDnIdYRvLDhXoOQQkibd4E9xw_k9y3S-ReWyP.mp4",
    category: "Video",
    isVideo: true,
  },
  {
    title: "Tax Filing Video 3",
    videoUrl: "/gallery/AQNV8oU-Fby46Z_y6aoJ1goq5sGeIZfFqLnUzPMPVcJgJXKkmnaf3Jj52OA9jYd7_dsUeL0p_zIYAm820WvkXs2s.mp4",
    category: "Video",
    isVideo: true,
  },
  {
    title: "Tax Filing Video 4",
    videoUrl: "/gallery/AQPwXdmBfEHs0YIz9yEb-70Jp_IZ-H1Mc6JkRwHHsqRYZOf1uMqtWKEKsff5_jAGpyB_WiG3J9hlZRMhEvJ4D_jPYuU3rfzzO224p-K-6_Lphg.mp4",
    category: "Video",
    isVideo: true,
  },
  {
    title: "Team Collaboration",
    imageUrl: "/gallery/515493964_122131569350899452_6486102041558837431_n.jpg",
    category: "Team",
  },
]
