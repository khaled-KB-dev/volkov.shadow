/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { MobileBottomNav } from './components/MobileBottomNav';
import { HomeHero } from './components/HomeHero';
import { SmartPlanner } from './components/SmartPlanner';
import { NutritionExplorer } from './components/NutritionExplorer';
import { ExerciseLibrary } from './components/ExerciseLibrary';
import { EncyclopediaSection } from './components/EncyclopediaSection';
import { TraineeToolkit } from './components/TraineeToolkit';
import { InstallPromptModal } from './components/InstallPromptModal';
import { Footer } from './components/Footer';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('home');
  const [activeSubTool, setActiveSubTool] = useState<any>('weight_tracker');
  const [plannerFocusSection, setPlannerFocusSection] = useState<'calories' | 'water' | 'faq' | null>(null);
  const [isInstallModalOpen, setIsInstallModalOpen] = useState<boolean>(false);

  const handleTabChange = (tabId: string, subTool?: string, focusSection?: 'calories' | 'water' | 'faq') => {
    setActiveTab(tabId);
    if (subTool) {
      setActiveSubTool(subTool);
    }
    if (focusSection) {
      setPlannerFocusSection(focusSection);
    } else {
      setPlannerFocusSection(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-950 text-slate-100 flex flex-col font-cairo antialiased selection:bg-cyan-500 selection:text-black">
      
      {/* Top Navigation Bar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        onOpenQuickPlanner={() => handleTabChange('planner')}
        onOpenInstallModal={() => setIsInstallModalOpen(true)}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        {activeTab === 'home' && (
          <HomeHero 
            onNavigate={handleTabChange} 
            onOpenInstallModal={() => setIsInstallModalOpen(true)}
          />
        )}

        {activeTab === 'toolkit' && (
          <TraineeToolkit initialSubTool={activeSubTool} />
        )}

        {activeTab === 'planner' && (
          <SmartPlanner
            onNavigateToExercises={() => handleTabChange('exercises')}
            initialFocusSection={plannerFocusSection}
          />
        )}

        {activeTab === 'nutrition' && (
          <NutritionExplorer />
        )}

        {activeTab === 'exercises' && (
          <ExerciseLibrary />
        )}

        {activeTab === 'encyclopedia' && (
          <EncyclopediaSection
            onNavigateToPlanner={() => handleTabChange('planner')}
            onNavigateToNutrition={() => handleTabChange('nutrition')}
          />
        )}
      </main>

      {/* Install PWA Modal */}
      <InstallPromptModal 
        isOpen={isInstallModalOpen}
        onClose={() => setIsInstallModalOpen(false)}
      />

      {/* Footer */}
      <Footer onNavigate={handleTabChange} />

      {/* Mobile Bottom Navigation (Ergonomic for smartphones) */}
      <MobileBottomNav
        activeTab={activeTab}
        setActiveTab={handleTabChange}
      />

    </div>
  );
}
