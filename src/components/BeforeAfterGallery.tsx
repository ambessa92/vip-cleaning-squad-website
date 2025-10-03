import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

interface BeforeAfterImage {
  id: string;
  category: string;
  title: string;
  description: string;
  beforeImage: string;
  afterImage: string;
  location: string;
}

// Using placeholder images - replace with actual before/after photos
const galleryImages: BeforeAfterImage[] = [
  {
    id: '1',
    category: 'Kitchen',
    title: 'Complete Kitchen Deep Clean',
    description: 'Grease removal, appliance cleaning, and cabinet sanitization',
    beforeImage: 'https://images.unsplash.com/photo-1565538810643-b5bdb714032a?w=800&q=80',
    afterImage: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=800&q=80',
    location: 'St. Catharines'
  },
  {
    id: '2',
    category: 'Bathroom',
    title: 'Bathroom Restoration',
    description: 'Tile scrubbing, grout cleaning, and fixture polishing',
    beforeImage: 'https://images.unsplash.com/photo-1604709177225-055f99402ea3?w=800&q=80',
    afterImage: 'https://images.unsplash.com/photo-1604709177595-ee9c2580e9a3?w=800&q=80',
    location: 'Niagara Falls'
  },
  {
    id: '3',
    category: 'Living Room',
    title: 'Living Space Transformation',
    description: 'Carpet cleaning, dusting, and furniture arrangement',
    beforeImage: 'https://images.unsplash.com/photo-1540932239986-30128078f3c5?w=800&q=80',
    afterImage: 'https://images.unsplash.com/photo-1565183997392-2f6f122e5912?w=800&q=80',
    location: 'Welland'
  },
  {
    id: '4',
    category: 'Office',
    title: 'Commercial Office Cleaning',
    description: 'Workspace sanitization and organization',
    beforeImage: 'https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=800&q=80',
    afterImage: 'https://images.unsplash.com/photo-1497366811353-6870744d04b2?w=800&q=80',
    location: 'Grimsby'
  },
  {
    id: '5',
    category: 'Bedroom',
    title: 'Master Bedroom Refresh',
    description: 'Deep cleaning, linen service, and organization',
    beforeImage: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?w=800&q=80',
    afterImage: 'https://images.unsplash.com/photo-1616594039964-ae9021a400a0?w=800&q=80',
    location: 'Lincoln'
  },
  {
    id: '6',
    category: 'Restaurant',
    title: 'Restaurant Kitchen Sanitization',
    description: 'Commercial grade cleaning for food service',
    beforeImage: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80',
    afterImage: 'https://images.unsplash.com/photo-1579027989536-b7b1f875659b?w=800&q=80',
    location: 'Niagara-on-the-Lake'
  },
  {
    id: '7',
    category: 'Move-out',
    title: 'Complete Move-out Cleaning',
    description: 'Full apartment restoration for deposit return',
    beforeImage: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80',
    afterImage: 'https://ugc.same-assets.com/NNc1yZuPRnG2FcMQNbPJ584IR_YAyrzz.png',
    location: 'Thorold'
  },
  {
    id: '8',
    category: 'Airbnb',
    title: 'Airbnb Turnover Service',
    description: 'Quick turnaround for vacation rental',
    beforeImage: 'https://images.unsplash.com/photo-1522444690501-83bff8a2e4f5?w=800&q=80',
    afterImage: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800&q=80',
    location: 'Pelham'
  }
];

const BeforeAfterGallery: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedImage, setSelectedImage] = useState<BeforeAfterImage | null>(null);
  const [showBefore, setShowBefore] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);

  const categories = ['All', 'Kitchen', 'Bathroom', 'Living Room', 'Office', 'Bedroom', 'Restaurant', 'Move-out', 'Airbnb'];

  const filteredImages = selectedCategory === 'All'
    ? galleryImages
    : galleryImages.filter(img => img.category === selectedCategory);

  const openModal = (image: BeforeAfterImage) => {
    setSelectedImage(image);
    setModalOpen(true);
    setShowBefore(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setSelectedImage(null);
  };

  return (
    <div className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center px-4 py-2 bg-yellow-100 rounded-full mb-4">
            <span className="text-yellow-600 font-medium">✨ See The VIP Difference</span>
          </div>
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Before & After <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">Transformations</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Real results from real cleaning projects across the Niagara region.
            See how we transform spaces with our professional cleaning services.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full transition-all ${
                selectedCategory === category
                  ? 'bg-blue-600 text-white'
                  : 'bg-white text-gray-700 hover:bg-gray-100'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredImages.map((image) => (
            <div
              key={image.id}
              className="bg-white rounded-lg shadow-lg overflow-hidden cursor-pointer transform transition-transform hover:scale-105"
              onClick={() => openModal(image)}
            >
              <div className="relative h-48 overflow-hidden group">
                <img
                  src={image.beforeImage}
                  alt={`Before ${image.title}`}
                  className="absolute inset-0 w-full h-full object-cover transition-opacity duration-500 group-hover:opacity-0"
                />
                <img
                  src={image.afterImage}
                  alt={`After ${image.title}`}
                  className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                />
                <div className="absolute top-2 left-2 bg-black bg-opacity-70 text-white px-2 py-1 rounded text-xs group-hover:opacity-0 transition-opacity">
                  Before
                </div>
                <div className="absolute top-2 left-2 bg-green-600 text-white px-2 py-1 rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity">
                  After
                </div>
              </div>
              <div className="p-4">
                <span className="inline-block px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full mb-2">
                  {image.category}
                </span>
                <h3 className="font-semibold text-gray-900 mb-1">{image.title}</h3>
                <p className="text-sm text-gray-600 mb-2">{image.description}</p>
                <p className="text-xs text-gray-500">📍 {image.location}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        {modalOpen && selectedImage && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-75">
            <div className="relative max-w-4xl w-full bg-white rounded-lg overflow-hidden">
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 z-10 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="relative">
                <img
                  src={showBefore ? selectedImage.beforeImage : selectedImage.afterImage}
                  alt={showBefore ? 'Before' : 'After'}
                  className="w-full h-[60vh] object-cover"
                />

                {/* Before/After Toggle */}
                <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-white rounded-full shadow-lg p-1 flex">
                  <button
                    onClick={() => setShowBefore(true)}
                    className={`px-4 py-2 rounded-full transition-all ${
                      showBefore ? 'bg-blue-600 text-white' : 'text-gray-700'
                    }`}
                  >
                    Before
                  </button>
                  <button
                    onClick={() => setShowBefore(false)}
                    className={`px-4 py-2 rounded-full transition-all ${
                      !showBefore ? 'bg-green-600 text-white' : 'text-gray-700'
                    }`}
                  >
                    After
                  </button>
                </div>

                {/* Navigation */}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    const currentIndex = galleryImages.findIndex(img => img.id === selectedImage.id);
                    const prevIndex = currentIndex === 0 ? galleryImages.length - 1 : currentIndex - 1;
                    setSelectedImage(galleryImages[prevIndex]);
                  }}
                  className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    const currentIndex = galleryImages.findIndex(img => img.id === selectedImage.id);
                    const nextIndex = currentIndex === galleryImages.length - 1 ? 0 : currentIndex + 1;
                    setSelectedImage(galleryImages[nextIndex]);
                  }}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white rounded-full p-2 shadow-lg hover:bg-gray-100"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              </div>

              <div className="p-6">
                <span className="inline-block px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full mb-3">
                  {selectedImage.category}
                </span>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{selectedImage.title}</h3>
                <p className="text-gray-600 mb-2">{selectedImage.description}</p>
                <p className="text-sm text-gray-500">📍 {selectedImage.location}</p>
              </div>
            </div>
          </div>
        )}

        {/* Call to Action */}
        <div className="mt-12 text-center">
          <p className="text-lg text-gray-600 mb-6">
            Ready to see these results in your own space?
          </p>
          <a
            href="/quote"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
          >
            Get Your Free Quote
            <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
};

export default BeforeAfterGallery;
