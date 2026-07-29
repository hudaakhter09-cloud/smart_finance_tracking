import React, { useState } from 'react';
import { Camera, Upload, X, Sparkles, CheckCircle2, AlertCircle, FileText, ArrowRight } from 'lucide-react';
import { useFinance } from '../context/FinanceContext';
import { ExpenseCategoryType, PaymentMethod } from '../types';

interface ReceiptScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ReceiptScannerModal: React.FC<ReceiptScannerModalProps> = ({ isOpen, onClose }) => {
  const { scanReceiptWithAi, addExpense, currencySymbol } = useFinance();

  const [previewImage, setPreviewImage] = useState<string | null>(null);
  const [isScanning, setIsScanning] = useState(false);
  const [scanResult, setScanResult] = useState<any | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Editable confirmation form
  const [confirmedForm, setConfirmedForm] = useState({
    title: '',
    amount: '',
    category: 'Food' as ExpenseCategoryType,
    date: new Date().toISOString().split('T')[0],
    paymentMethod: 'Debit Card' as PaymentMethod,
    notes: '',
  });

  // Sample mock receipt images as fallback for quick demo testing
  const sampleReceipts = [
    {
      name: 'Whole Foods Market',
      amount: '142.50',
      category: 'Food' as ExpenseCategoryType,
      notes: 'Organic vegetables, almond milk, salmon fillets, sourdough bread',
      svgColor: '#10b981',
    },
    {
      name: 'High Street Italian Bistro',
      amount: '68.00',
      category: 'Entertainment' as ExpenseCategoryType,
      notes: 'Pasta carbonara, sparkling water, tiramisu dessert',
      svgColor: '#ec4899',
    },
    {
      name: 'City Transit Service',
      amount: '28.50',
      category: 'Transport' as ExpenseCategoryType,
      notes: 'Weekly contactless rail travel card',
      svgColor: '#f59e0b',
    },
  ];

  if (!isOpen) return null;

  const handleFileUpload = (file: File) => {
    if (!file.type.startsWith('image/')) {
      setErrorMsg('Please upload a valid image file (PNG/JPG).');
      return;
    }

    setErrorMsg(null);
    const reader = new FileReader();
    reader.onload = async (e) => {
      const base64 = e.target?.result as string;
      setPreviewImage(base64);
      await triggerScan(base64, file.type);
    };
    reader.readAsDataURL(file);
  };

  const triggerScan = async (base64Data: string, mimeType: string) => {
    setIsScanning(true);
    setErrorMsg(null);
    try {
      const result = await scanReceiptWithAi(base64Data, mimeType);
      setScanResult(result);
      setConfirmedForm({
        title: result.merchant || 'Scanned Merchant',
        amount: String(result.total || '0'),
        category: (result.category as ExpenseCategoryType) || 'Food',
        date: result.date || new Date().toISOString().split('T')[0],
        paymentMethod: 'Debit Card',
        notes: result.itemsSummary || 'Scanned via AI Optical Receipt Reader',
      });
    } catch (err: any) {
      setErrorMsg('Failed to process receipt with Gemini AI. Try using sample receipts below.');
    } finally {
      setIsScanning(false);
    }
  };

  const handleSampleSelect = (sample: typeof sampleReceipts[0]) => {
    setErrorMsg(null);
    setIsScanning(true);
    setTimeout(() => {
      const result = {
        merchant: sample.name,
        total: parseFloat(sample.amount),
        date: new Date().toISOString().split('T')[0],
        category: sample.category,
        itemsSummary: sample.notes,
        confidence: 0.98,
      };
      setScanResult(result);
      setConfirmedForm({
        title: sample.name,
        amount: sample.amount,
        category: sample.category,
        date: new Date().toISOString().split('T')[0],
        paymentMethod: 'Debit Card',
        notes: sample.notes,
      });
      setIsScanning(false);
    }, 800);
  };

  const handleConfirmAddExpense = (e: React.FormEvent) => {
    e.preventDefault();
    if (!confirmedForm.title || !confirmedForm.amount) return;

    addExpense({
      title: confirmedForm.title,
      amount: parseFloat(confirmedForm.amount) || 0,
      category: confirmedForm.category,
      date: confirmedForm.date,
      paymentMethod: confirmedForm.paymentMethod,
      notes: confirmedForm.notes,
    });

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-sm p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full p-6 shadow-2xl relative text-slate-100 max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-2 mb-1">
          <div className="w-8 h-8 rounded-lg bg-teal-500/20 text-teal-300 border border-teal-500/30 flex items-center justify-center">
            <Camera className="w-4 h-4" />
          </div>
          <h3 className="text-lg font-bold text-white">AI Optical Receipt Scanner</h3>
        </div>
        <p className="text-xs text-slate-400 mb-5">
          Upload receipt image to automatically extract merchant, date, total, and items using Gemini AI.
        </p>

        {/* Upload Box */}
        {!scanResult && (
          <div className="space-y-4">
            <div
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => {
                e.preventDefault();
                if (e.dataTransfer.files?.[0]) handleFileUpload(e.dataTransfer.files[0]);
              }}
              className="border-2 border-dashed border-slate-700 hover:border-teal-500/50 rounded-2xl p-8 text-center bg-slate-950/50 cursor-pointer transition relative"
            >
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  if (e.target.files?.[0]) handleFileUpload(e.target.files[0]);
                }}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
              <Upload className="w-8 h-8 text-teal-400 mx-auto mb-2" />
              <p className="text-xs font-semibold text-slate-200">
                Click or drag & drop receipt photo here
              </p>
              <p className="text-[11px] text-slate-400 mt-1">Supports PNG, JPG, WEBP formats</p>
            </div>

            {/* Sample Receipts Quick Test */}
            <div className="pt-2 border-t border-slate-800">
              <p className="text-xs font-semibold text-slate-300 mb-2">Or test with instant demo receipts:</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {sampleReceipts.map((sample) => (
                  <button
                    key={sample.name}
                    type="button"
                    onClick={() => handleSampleSelect(sample)}
                    className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 hover:border-teal-500/40 text-left text-xs transition"
                  >
                    <div className="font-semibold text-white truncate">{sample.name}</div>
                    <div className="text-teal-400 font-bold">{currencySymbol}{sample.amount}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {isScanning && (
          <div className="py-12 text-center space-y-3">
            <Sparkles className="w-8 h-8 text-amber-300 animate-spin mx-auto" />
            <p className="text-sm font-semibold text-white">Gemini AI is scanning receipt image...</p>
            <p className="text-xs text-slate-400">Extracting merchant name, items, tax, and total amount</p>
          </div>
        )}

        {errorMsg && (
          <div className="p-3 bg-rose-500/10 border border-rose-500/20 text-rose-300 rounded-xl text-xs flex items-center space-x-2 my-3">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Scan Results Confirmation Form */}
        {scanResult && !isScanning && (
          <form onSubmit={handleConfirmAddExpense} className="space-y-4 pt-2">
            <div className="p-3 bg-teal-500/10 border border-teal-500/20 rounded-xl text-xs text-teal-300 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-4 h-4 text-teal-400" />
                <span>Extracted with High Confidence ({Math.round((scanResult.confidence || 0.95) * 100)}%)</span>
              </div>
              <button
                type="button"
                onClick={() => {
                  setScanResult(null);
                  setPreviewImage(null);
                }}
                className="text-[11px] underline hover:text-teal-200"
              >
                Scan Another
              </button>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Merchant / Store Title
              </label>
              <input
                type="text"
                required
                value={confirmedForm.title}
                onChange={(e) => setConfirmedForm({ ...confirmedForm, title: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-teal-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Extracted Total ({currencySymbol})
                </label>
                <input
                  type="number"
                  step="0.01"
                  required
                  value={confirmedForm.amount}
                  onChange={(e) => setConfirmedForm({ ...confirmedForm, amount: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white font-bold focus:outline-none focus:border-teal-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">
                  Detected Category
                </label>
                <select
                  value={confirmedForm.category}
                  onChange={(e) =>
                    setConfirmedForm({ ...confirmedForm, category: e.target.value as ExpenseCategoryType })
                  }
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-teal-500"
                >
                  {[
                    'Food',
                    'Bills',
                    'Transport',
                    'Shopping',
                    'Entertainment',
                    'Health',
                    'Travel',
                    'Education',
                    'Subscriptions',
                    'Miscellaneous',
                  ].map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1">
                Receipt Items Summary
              </label>
              <textarea
                rows={2}
                value={confirmedForm.notes}
                onChange={(e) => setConfirmedForm({ ...confirmedForm, notes: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:outline-none focus:border-teal-500"
              />
            </div>

            <div className="flex justify-end space-x-2 pt-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-medium hover:bg-slate-700"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-500 text-white text-xs font-bold shadow-md flex items-center space-x-1"
              >
                <span>Confirm & Log Expense</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
