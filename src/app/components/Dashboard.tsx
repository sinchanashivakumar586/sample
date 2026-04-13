import { Users, UserPlus, GraduationCap, TrendingUp } from 'lucide-react';

interface DashboardProps {
  totalStudents: number;
}

export function Dashboard({ totalStudents }: DashboardProps) {
  const stats = [
    {
      label: 'Total Students',
      value: totalStudents.toString(),
      icon: Users,
      color: 'bg-blue-500',
    },
    {
      label: 'Departments',
      value: '4',
      icon: GraduationCap,
      color: 'bg-green-500',
    },
    {
      label: 'New This Month',
      value: '12',
      icon: UserPlus,
      color: 'bg-purple-500',
    },
    {
      label: 'Active Rate',
      value: '98%',
      icon: TrendingUp,
      color: 'bg-orange-500',
    },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="bg-white rounded-2xl p-6 border border-gray-200 hover:shadow-lg transition-shadow"
            >
              <div className="flex items-center gap-4">
                <div className={`${stat.color} rounded-xl p-3`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-gray-600 text-sm">{stat.label}</p>
                  <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-8 bg-white rounded-2xl p-6 border border-gray-200">
        <h2 className="text-xl font-bold text-gray-900 mb-4">Recent Activity</h2>
        <div className="space-y-3">
          {[
            'New student John Doe added to Computer Science',
            'Student record updated for Jane Smith',
            'Department Electronics updated with 5 new students',
          ].map((activity, index) => (
            <div key={index} className="flex items-center gap-3 py-2">
              <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
              <p className="text-gray-700">{activity}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
