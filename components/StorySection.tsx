import React, { useState, useRef } from 'react';
import { Story } from '../types';
import { Edit3, Image as ImageIcon, Check, Upload } from 'lucide-react';

interface StorySectionProps {
  story: Story;
  onUpdateStory: (story: Story) => void;
}

export const StorySection: React.FC<StorySectionProps> = ({ story, onUpdateStory }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editedText, setEditedText] = useState(story.text);
  const [previewImage, setPreviewImage] = useState(story.imageUrl);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setPreviewImage(url);
    }
  };

  const handleSave = () => {
    onUpdateStory({ text: editedText, imageUrl: previewImage });
    setIsEditing(false);
  };

  return (
    <div className="bg-white/60 backdrop-blur-md border border-white p-6 rounded-[2rem] shadow-lg">
      <div className="flex justify-between items-center mb-4">
         <h2 className="text-xl font-bold text-gray-700 flex items-center gap-2">
           <span className="text-2xl">📖</span> Câu chuyện của tôi
         </h2>
         <button 
           onClick={() => {
             if (isEditing) handleSave();
             else setIsEditing(true);
           }}
           className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all ${isEditing ? 'bg-green-100 text-green-600 hover:bg-green-200' : 'bg-gray-100 text-gray-500 hover:bg-primary/10 hover:text-primary'}`}
         >
           {isEditing ? <><Check size={16}/> Lưu lại</> : <><Edit3 size={16}/> Chỉnh sửa</>}
         </button>
      </div>

      <div className="flex flex-col md:flex-row gap-6">
        <div className="w-full md:w-1/3 flex-shrink-0">
          <div className="relative aspect-[3/4] md:aspect-square rounded-2xl overflow-hidden bg-gray-100 group border-4 border-white shadow-sm">
            <img 
              src={previewImage} 
              alt="Story visual" 
              className="w-full h-full object-cover"
            />
            {isEditing && (
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="bg-white text-gray-800 px-4 py-2 rounded-full font-bold flex items-center gap-2 hover:bg-gray-50"
                >
                  <Upload size={16} /> Đổi ảnh
                </button>
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleImageChange} 
                  className="hidden" 
                  accept="image/*"
                />
              </div>
            )}
          </div>
        </div>

        <div className="flex-grow">
          {isEditing ? (
            <textarea
              value={editedText}
              onChange={(e) => setEditedText(e.target.value)}
              className="w-full h-full min-h-[150px] p-4 rounded-xl border-2 border-primary/20 focus:border-primary focus:outline-none bg-white/50 resize-none text-gray-700"
              placeholder="Chia sẻ câu chuyện của bạn..."
            />
          ) : (
            <div className="prose prose-pink">
              <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">
                {story.text}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};