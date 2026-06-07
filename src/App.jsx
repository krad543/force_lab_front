import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { NotificationProvider } from './components/Notification';

import MainPage from './pages/MainPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import TrainingsPage from './pages/TrainingsPage';
import MyTrainingsPage from './pages/MyTrainingsPage';
import AchievementsPage from './pages/AchievementsPage';
import ProgressPage from './pages/ProgressPage';
import ProfilePage from './pages/ProfilePage';
import TrainingPlansPage from './pages/TrainingPlansPage';
import CoachAthletesPage from './pages/CoachAthletesPage';
import CompetitionsPage from './pages/CompetitionsPage';
import RatingPage from './pages/RatingPage';
import GarminImportPage from './pages/GarminImportPage';

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <NotificationProvider>
                    <Routes>
                        <Route path="/" element={<MainPage />} />
                        <Route path="/login" element={<LoginPage />} />
                        <Route path="/register" element={<RegisterPage />} />
                        <Route path="/trainings" element={<TrainingsPage />} />
                        <Route path="/my-trainings" element={<MyTrainingsPage />} />
                        <Route path="/achievements" element={<AchievementsPage />} />
                        <Route path="/progress" element={<ProgressPage />} />
                        <Route path="/profile" element={<ProfilePage />} />
                        <Route path="/training-plans" element={<TrainingPlansPage />} />
                        <Route path="/coach/athletes" element={<CoachAthletesPage />} />
                        <Route path="/competitions" element={<CompetitionsPage />} />
                        <Route path="/rating" element={<RatingPage />} />
                        <Route path="/import" element={<GarminImportPage />} />
                    </Routes>
                </NotificationProvider>
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;
