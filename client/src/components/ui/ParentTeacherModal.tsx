import React, { useEffect, useRef } from 'react';

interface ParentTeacherModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const ParentTeacherModal: React.FC<ParentTeacherModalProps> = ({ isOpen, onClose }) => {
  const modalRef = useRef<HTMLDivElement>(null);

  // Close modal when clicking outside of content
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  // Close on ESC key
  useEffect(() => {
    const handleEscKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener('keydown', handleEscKey);
    }

    return () => {
      document.removeEventListener('keydown', handleEscKey);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-70 transition-opacity">
      <div 
        ref={modalRef}
        className="bg-white rounded-lg shadow-xl w-11/12 max-w-lg p-4 sm:p-6 transform transition-all overflow-y-auto max-h-[90vh] md:max-h-[80vh]"
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg sm:text-xl font-bold text-blue-800 pr-2">Message for Parents & Teachers</h2>
          <button 
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors flex-shrink-0"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <div className="prose prose-sm text-gray-700 mb-4">
          <p className="font-semibold mb-2">Parents & Teachers,</p>
          
          <p className="mb-2">
            We know you face the tough mission of helping children with various school challenges. 
            No one knows your child or student as well as you do! With a little help from Vibecoding, 
            you can easily create custom-made exercises for your little genius.
          </p>
          
          <p className="mb-2">
            You don't need to know any coding—Vibecoding will turn your ideas into effective 
            educational tools. Prepare math problems of any level, language exercises, geography 
            examples, or history tests, all with simple typing or voice commands. Plus, you can 
            do it in any language!
          </p>
          
          <p className="mb-4">
            We hope this simple math quest demonstrates the powerful tools Vibecoding can provide.
          </p>
        </div>
        
        <div className="mt-6 flex justify-center">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default ParentTeacherModal;