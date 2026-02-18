import React, { useEffect, useState } from 'react';
import { useUser } from '../context/UserContext';
import api from '../api';
import { Activity, Flame, Clock, Calendar } from 'lucide-react';

interface ActivityLog {
    id: number;
    type: string;
    duration_minutes: number;
    calories_burned: number;
    created_at: string;
}

interface DailyStats {
    total_minutes: number;
    total_calories: number;
    activity_count: number;
}

const Dashboard: React.FC = () => {
    const { user } = useUser();
    const [activities, setActivities] = useState<ActivityLog[]>([]);
    const [stats, setStats] = useState<DailyStats>({ total_minutes: 0, total_calories: 0, activity_count: 0 });
    const [newActivity, setNewActivity] = useState({ type: 'Cardio', duration_minutes: 30, calories_burned: 300 });

    const fetchData = async () => {
        if (user) {
            try {
                const [logsRes, statsRes] = await Promise.all([
                    api.get(`/activity/${user.id}`),
                    api.get(`/activity/${user.id}/stats`)
                ]);
                setActivities(logsRes.data);
                setStats(statsRes.data);
            } catch (error) {
                console.error("Error fetching dashboard data", error);
            }
        }
    };

    useEffect(() => {
        fetchData();
    }, [user]);

    const handleLogActivity = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;
        try {
            await api.post('/activity/', { ...newActivity, user_id: user.id });
            await fetchData();
            alert('Activity logged!');
        } catch (error) {
            console.error("Error logging activity", error);
        }
    };

    if (!user) {
        return <div className="text-center p-10">Please create a profile to view your dashboard.</div>;
    }

    return (
        <div className="space-y-8">
            {/* Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
                    <div className="p-3 bg-orange-100 text-orange-600 rounded-lg">
                        <Flame className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Calories Burned</p>
                        <h3 className="text-2xl font-bold">{stats.total_calories} kcal</h3>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
                    <div className="p-3 bg-blue-100 text-blue-600 rounded-lg">
                        <Clock className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Active Minutes</p>
                        <h3 className="text-2xl font-bold">{stats.total_minutes} min</h3>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
                    <div className="p-3 bg-purple-100 text-purple-600 rounded-lg">
                        <Activity className="w-6 h-6" />
                    </div>
                    <div>
                        <p className="text-sm text-gray-500">Workouts</p>
                        <h3 className="text-2xl font-bold">{stats.activity_count}</h3>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Recent Activity */}
                <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                    <h3 className="text-lg font-bold mb-4">Recent Activity</h3>
                    <div className="space-y-4">
                        {activities.length === 0 ? (
                            <p className="text-gray-500 text-sm">No activities logged yet.</p>
                        ) : (
                            activities.map((activity) => (
                                <div key={activity.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                                    <div className="flex items-center gap-3">
                                        <div className="p-2 bg-white rounded-md shadow-sm">
                                            <Activity className="w-5 h-5 text-indigo-600" />
                                        </div>
                                        <div>
                                            <h4 className="font-medium text-gray-900">{activity.type}</h4>
                                            <p className="text-xs text-gray-500">{new Date(activity.created_at).toLocaleDateString()}</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-bold text-gray-900">{activity.calories_burned} kcal</p>
                                        <p className="text-xs text-gray-500">{activity.duration_minutes} min</p>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* Quick Log */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 h-fit">
                    <h3 className="text-lg font-bold mb-4">Log Workout</h3>
                    <form onSubmit={handleLogActivity} className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Type</label>
                            <select
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                                value={newActivity.type}
                                onChange={(e) => setNewActivity({ ...newActivity, type: e.target.value })}
                            >
                                <option>Cardio</option>
                                <option>Strength</option>
                                <option>Yoga</option>
                                <option>HIIT</option>
                                <option>Walk</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Duration (min)</label>
                            <input
                                type="number"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                                value={newActivity.duration_minutes}
                                onChange={(e) => setNewActivity({ ...newActivity, duration_minutes: Number(e.target.value) })}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Calories</label>
                            <input
                                type="number"
                                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
                                value={newActivity.calories_burned}
                                onChange={(e) => setNewActivity({ ...newActivity, calories_burned: Number(e.target.value) })}
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full bg-indigo-600 text-white py-2 px-4 rounded-md hover:bg-indigo-700 transition-colors font-medium"
                        >
                            Log Activity
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
