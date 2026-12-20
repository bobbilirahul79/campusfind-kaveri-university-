import React from 'react';
import ReportForm from '../components/ReportForm';

export default function ReportFoundPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <ReportForm mode="found" />
    </div>
  );
}
