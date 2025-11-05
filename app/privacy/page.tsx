export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-bear-50 to-white dark:from-bear-900 dark:to-bear-800 py-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-5xl font-bold text-bear-900 dark:text-white mb-8">Privacy Policy</h1>

        <div className="card space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-bear-900 dark:text-white mb-3">No Tracking</h2>
            <p className="text-bear-700 dark:text-bear-300">
              TrackBear does not track users. We do not use analytics services, advertising networks, or any 
              third-party tracking tools. Your writing activity and personal data are your business, not ours.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-bear-900 dark:text-white mb-3">Data Storage</h2>
            <p className="text-bear-700 dark:text-bear-300 mb-3">
              All data you create in TrackBear stays on servers controlled by us and is never shared with third parties. 
              This includes:
            </p>
            <ul className="list-disc list-inside text-bear-700 dark:text-bear-300 space-y-2">
              <li>Your account information (username, email)</li>
              <li>Your writing projects and progress data</li>
              <li>Your goals, targets, and habits</li>
              <li>Your leaderboard participation</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-bear-900 dark:text-white mb-3">What We Collect</h2>
            <p className="text-bear-700 dark:text-bear-300 mb-3">
              We collect only the minimum information necessary to provide the service:
            </p>
            <ul className="list-disc list-inside text-bear-700 dark:text-bear-300 space-y-2">
              <li>Account credentials for authentication</li>
              <li>Project data that you explicitly create</li>
              <li>Progress entries that you log</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-bear-900 dark:text-white mb-3">Data Security</h2>
            <p className="text-bear-700 dark:text-bear-300">
              We implement industry-standard security measures to protect your data. Your information is stored 
              securely and accessed only when necessary to provide the service to you.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-bear-900 dark:text-white mb-3">Your Rights</h2>
            <p className="text-bear-700 dark:text-bear-300 mb-3">
              You have complete control over your data:
            </p>
            <ul className="list-disc list-inside text-bear-700 dark:text-bear-300 space-y-2">
              <li>You can export your data at any time</li>
              <li>You can delete your account and all associated data</li>
              <li>You can request information about what data we store</li>
            </ul>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-bear-900 dark:text-white mb-3">No Ads, Ever</h2>
            <p className="text-bear-700 dark:text-bear-300">
              TrackBear is ad-free and will always remain so. We do not sell user data, display advertisements, 
              or participate in any monetization schemes that compromise user privacy.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-bear-900 dark:text-white mb-3">Cookies</h2>
            <p className="text-bear-700 dark:text-bear-300">
              We use only essential cookies necessary for authentication and maintaining your login session. 
              No tracking or advertising cookies are used.
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-bear-900 dark:text-white mb-3">Changes to This Policy</h2>
            <p className="text-bear-700 dark:text-bear-300">
              If we make changes to this privacy policy, we will notify users through the application. 
              We will never reduce your privacy protections without your explicit consent.
            </p>
          </div>

          <div className="bg-primary-50 dark:bg-primary-900/20 border border-primary-200 dark:border-primary-800 rounded-lg p-6 mt-8">
            <h3 className="text-xl font-bold text-bear-900 dark:text-white mb-2">Questions?</h3>
            <p className="text-bear-700 dark:text-bear-300">
              If you have any questions about our privacy practices, please contact us. We're committed to 
              transparency and protecting your privacy.
            </p>
          </div>
        </div>

        <p className="text-center text-bear-500 dark:text-bear-400 mt-8 text-sm">
          Last updated: November 5, 2025
        </p>
      </div>
    </div>
  );
}
