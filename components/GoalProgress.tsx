import React, { useState } from 'react';
import { CampaignGoal } from '../types';
import { Target, Edit2, Save, X } from 'lucide-react';

interface GoalProgressProps {
  goal: CampaignGoal;
  onUpdateGoal: (newGoal: CampaignGoal) => void;
}

export const GoalProgress: React.FC<GoalProgressProps> = ({ goal, onUpdateGoal }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editAmount, setEditAmount] = useState(goal.targetAmount.toString());

  const progress = Math.min((goal.currentAmount / goal.targetAmount) * 100, 100);
  
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('vi-VN', { style: 'currency', currency: goal.currency }).format(amount);
  };

  const handleSave = () => {
    const newTarget = parseInt(editAmount.replace(/\D/g, ''), 10) || 0;
    onUpdateGoal({ ...goal, targetAmount: newTarget });
    setIsEditing(false);
  };

  return (
    <div className="bg-white rounded-3xl p-6 shadow-lg border border-pink-100 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-2 bg-pink-50">
        <div 
          className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-1000 ease-out"
          style={{ width: `${progress}%` }}
        ></div>
      </div>
      
      <div className="flex justify-between items-start mb-2 mt-2">
        <h3 className="text-gray-500 font-semibold text-sm uppercase tracking-wider flex items-center gap-2">
          <Target size={16} className="text-primary" />
          Mục tiêu Donate
        </h3>
        <button 
          onClick={() => setIsEditing(!isEditing)}
          className="text-gray-400 hover:text-primary transition-colors"
        >
          {isEditing ? <X size={16} /> : <Edit2 size={16} />}
        </button>
      </div>

      <div className="flex items-end gap-2 mb-4 flex-wrap">
        <span className="text-3xl font-bold text-gray-800">
          {formatCurrency(goal.currentAmount)}
        </span>
        <span className="text-gray-400 font-medium mb-1">
          / 
          {isEditing ? (
            <div className="inline-flex items-center gap-1 ml-2">
              <input
                type="number"
                value={editAmount}
                onChange={(e) => setEditAmount(e.target.value)}
                className="border-b-2 border-primary focus:outline-none w-32 px-1 text-gray-800 font-bold"
                autoFocus
              />
              <button onClick={handleSave} className="text-green-500 hover:text-green-600">
                <Save size={18} />
              </button>
            </div>
          ) : (
             <span className="ml-1">{formatCurrency(goal.targetAmount)}</span>
          )}
        </span>
      </div>

      <div className="w-full bg-gray-100 rounded-full h-4 mb-2 overflow-hidden">
        <div 
          className="bg-gradient-to-r from-primary to-accent h-full rounded-full transition-all duration-1000 relative"
          style={{ width: `${progress}%` }}
        >
            <div className="absolute inset-0 bg-white/20 animate-pulse"></div>
        </div>
      </div>
      
      <div className="flex justify-between text-xs font-medium text-gray-400">
        <span>Đã đạt {progress.toFixed(1)}%</span>
        <span>{goal.targetAmount - goal.currentAmount > 0 ? `Còn thiếu ${formatCurrency(goal.targetAmount - goal.currentAmount)}` : 'Đã hoàn thành! 🎉'}</span>
      </div>
    </div>
  );
};