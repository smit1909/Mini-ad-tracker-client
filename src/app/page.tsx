import NoSsr from '../components/common/NoSsr';
import LinkGenerator from '../components/dashboard/LinkGenerator';
import ReportsView from '../components/dashboard/ReportsView';

export default function Home() {
  return (
    <main className="container">
      <header className="header">
        <h1>Mini Ad Tracker</h1>
        <p>Advanced Tracking & Attribution System</p>
      </header>

      <div className="grid">
        <NoSsr>
          <LinkGenerator />
        </NoSsr>
        <NoSsr>
          <ReportsView />
        </NoSsr>
      </div>
    </main>
  );
}
