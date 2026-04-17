/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import RootNavigator from './app/navigation/RootNavigator';
import { getDraftCheckin, clearDraft } from './data/storage';

export default function App() {
  useEffect(() => {
    // Crash recovery — check for unsaved draft on launch
    const checkDraft = async () => {
      const draft = await getDraftCheckin();
      if (draft) {
        if (window.confirm('Unsaved Check-in Found. You have an unsaved check-in from earlier. Would you like to continue?')) {
          // In a real app we'd open the modal with the draft
          // For this web demo, we'll just log it
          console.log('Recovery draft:', draft);
        } else {
          await clearDraft();
        }
      }
    };
    checkDraft();

    // Add no-scrollbar utility to the document
    const style = document.createElement('style');
    style.innerHTML = `
      .no-scrollbar::-webkit-scrollbar {
        display: none;
      }
      .no-scrollbar {
        -ms-overflow-style: none;
        scrollbar-width: none;
      }
      body {
        background-color: #0D0D0D;
        color: white;
        user-select: none;
        -webkit-tap-highlight-color: transparent;
      }
    `;
    document.head.appendChild(style);
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-[#121212] items-center justify-center p-4">
      <div className="flex-1 flex flex-col w-full max-w-sm bg-[#0D0D0D] mobile-glow relative overflow-hidden h-[812px] rounded-[40px] border-[8px] border-[#333]">
        {/* Status Bar Mockup */}
        <div className="h-11 px-6 flex justify-between items-center text-sm font-medium">
          <span>9:41</span>
          <div className="flex gap-1.5 items-center">
            <span>📶</span>
            <span>🔋</span>
          </div>
        </div>
        <div className="flex-1 overflow-hidden relative flex flex-col">
          <RootNavigator />
        </div>
      </div>
    </div>
  );
}

