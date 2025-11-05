export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-bear-50 to-white dark:from-bear-900 dark:to-bear-800 py-16">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-5xl font-bold text-bear-900 dark:text-white mb-8">About TrackBear</h1>

        <div className="card mb-8">
          <h2 className="text-2xl font-bold text-bear-900 dark:text-white mb-4">Our Story</h2>
          <div className="prose dark:prose-invert max-w-none">
            <p className="text-bear-700 dark:text-bear-300 mb-4">
              TrackBear started with a spreadsheet created for the founder's partner to track her yearly writing goal. 
              Years later, after a successful NaNoWriMo, the partner faced editing a novel, and the need for better 
              tracking methods became apparent.
            </p>
            <p className="text-bear-700 dark:text-bear-300 mb-4">
              Traditional word count trackers weren't enough for the editing process, which requires tracking chapters, 
              scenes, and revisions rather than just words. This realization led to the creation of TrackBear - a flexible 
              writing tracker that adapts to however you write.
            </p>
            <p className="text-bear-700 dark:text-bear-300">
              Whether you're writing a novel, editing a manuscript, composing poetry, creating a webcomic, or working on 
              any other writing project, TrackBear is designed to support your unique creative process.
            </p>
          </div>
        </div>

        <div className="card mb-8">
          <h2 className="text-2xl font-bold text-bear-900 dark:text-white mb-4">What Makes TrackBear Different</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-bear-900 dark:text-white mb-2">Flexible Tracking</h3>
              <p className="text-bear-700 dark:text-bear-300">
                Track what matters for your project: words, chapters, pages, scenes, lines, or time. You can even 
                switch tracking methods mid-project as your needs evolve.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-bear-900 dark:text-white mb-2">Privacy First</h3>
              <p className="text-bear-700 dark:text-bear-300">
                TrackBear is not a social network. Your writing data is private and stays with you. No ads, 
                no data harvesting, no hidden costs.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-bear-900 dark:text-white mb-2">Community Features</h3>
              <p className="text-bear-700 dark:text-bear-300">
                Create private leaderboards to share progress with trusted friends and writing partners. Compete, 
                support, and celebrate achievements together.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-bear-900 dark:text-white mb-2">Always Free</h3>
              <p className="text-bear-700 dark:text-bear-300">
                TrackBear is free to use, forever. We believe writing tools should be accessible to everyone, 
                regardless of budget.
              </p>
            </div>
          </div>
        </div>

        <div className="card bg-primary-50 dark:bg-primary-900/20 border-primary-200 dark:border-primary-800">
          <h2 className="text-2xl font-bold text-bear-900 dark:text-white mb-4">Our Mission</h2>
          <p className="text-bear-700 dark:text-bear-300 text-lg">
            To provide writers with a simple, flexible, and private tool that supports their creative journey - 
            however they choose to write.
          </p>
        </div>
      </div>
    </div>
  );
}
