import Layout from '../components/layout/Layout';
import Card, { CardHeader, CardBody } from '../components/ui/Card';
import { CurrencyDollarIcon, UsersIcon, DocumentTextIcon, TrendingUpIcon } from '@heroicons/react/outline';

const stats = [
  { name: 'Total Revenue', value: '$45,231.89', change: '+12%', icon: CurrencyDollarIcon },
  { name: 'Customers', value: '2,345', change: '+18%', icon: UsersIcon },
  { name: 'Invoices', value: '1,234', change: '+4%', icon: DocumentTextIcon },
  { name: 'Growth', value: '32.5%', change: '+2.5%', icon: TrendingUpIcon },
];

export default function Dashboard() {
  return (
    <Layout>
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <Card key={stat.name}>
              <CardBody>
                <div className="flex items-center">
                  <div className="flex-shrink-0">
                    <stat.icon className="h-8 w-8 text-gray-400" />
                  </div>
                  <div className="ml-4 w-0 flex-1">
                    <p className="text-sm font-medium text-gray-900 truncate">{stat.name}</p>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    <p className="text-sm text-green-600">{stat.change} from last month</p>
                  </div>
                </div>
              </CardBody>
            </Card>
          ))}
        </div>
      </div>
    </Layout>
  );
}
