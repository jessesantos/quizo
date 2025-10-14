// scripts/components/Loading.js

function Loading({ text }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50 flex items-center justify-center">
      <div className="text-center">
        <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-500 mb-4"></div>
        <h2 className="text-2xl font-semibold text-gray-700">{text}</h2>
      </div>
    </div>
  );
}