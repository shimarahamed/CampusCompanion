import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Teacher Portal - Campus Companion',
  description: 'Manage your classes, assignments, and students.',
};

export default function TeacherLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // You can add a teacher-specific sidebar or sub-navigation here in the future
    <div className="w-full">
        {children}
    </div>
  );
}
