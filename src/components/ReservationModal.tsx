import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle2 } from 'lucide-react';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReservationModal = ({ isOpen, onClose }: ReservationModalProps) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-rich-black/80 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-md glass-card p-10 rounded-3xl text-center shadow-2xl"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors"
            >
              <X size={24} />
            </button>

            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 rounded-full bg-gold/20 flex items-center justify-center text-gold">
                <CheckCircle2 size={48} />
              </div>
            </div>

            <h3 className="text-3xl font-serif mb-4 text-gold">Thank You!</h3>
            <p className="text-white/70 mb-8 leading-relaxed">
              Your reservation request has been received. Our team is processing it and will contact you shortly to confirm your booking.
            </p>

            <button
              onClick={onClose}
              className="w-full bg-gold hover:bg-gold-dark text-rich-black font-bold py-4 rounded-xl transition-all"
            >
              CLOSE
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
