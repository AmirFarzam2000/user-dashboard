import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { AlertTriangle } from 'lucide-react';
import { motion } from 'framer-motion';

interface ConfirmationDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
  variant?: 'default' | 'destructive';
}

export function ConfirmationDialog({
  isOpen,
  onClose,
  onConfirm,
  title = 'Confirm Action',
  description = 'Are you sure you want to proceed?',
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  variant = 'default',
}: ConfirmationDialogProps) {
  const handleConfirm = () => {
    onConfirm();
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[425px] border-border/50 shadow-2xl">
        <DialogHeader>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring' }}
            className="flex items-center gap-3"
          >
            {variant === 'destructive' && (
              <div className="flex items-center justify-center w-12 h-12 rounded-full bg-linear-to-br from-destructive/20 to-destructive/10">
                <AlertTriangle className="w-6 h-6 text-destructive" />
              </div>
            )}
            <DialogTitle className="text-xl font-bold">{title}</DialogTitle>
          </motion.div>
          <DialogDescription className="pt-3 text-base">{description}</DialogDescription>
        </DialogHeader>
        <DialogFooter className="gap-3 mt-4">
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={onClose}
            className="px-4 py-2.5 border border-border rounded-xl hover:bg-accent transition-all duration-200 font-medium"
          >
            {cancelText}
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleConfirm}
            className={`px-4 py-2.5 rounded-xl transition-all duration-200 font-medium shadow-lg hover:shadow-xl ${
              variant === 'destructive'
                ? 'bg-linear-to-r from-destructive to-destructive/90 text-destructive-foreground hover:from-destructive/90 hover:to-destructive/80'
                : 'bg-linear-to-r from-primary to-primary/90 text-primary-foreground hover:from-primary/90 hover:to-primary/80'
            }`}
          >
            {confirmText}
          </motion.button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
