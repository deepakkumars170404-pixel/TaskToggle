import React, { useState, useMemo } from 'react';
import { useTaskToggle } from '../../context/TaskToggleContext';
import { AddAdmissionModal } from '../common/AddAdmissionModal';
import {
  GraduationCap,
  Plus,
  Search,
  Phone,
  Mail,
  Calendar,
  Clock,
  Trash2,
  BookOpen,
} from 'lucide-react';

export const StaffAdmissionsView: React.FC = () => {
  const { currentUser, admissions, deleteAdmission } = useTaskToggle();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const myAdmissions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return admissions.filter((a) => {
      if (a.staffId !== currentUser.id) return false;
      if (!q) return true;
      return (
        a.studentName.toLowerCase().includes(q) ||
        a.courseName.toLowerCase().includes(q) ||
        String(a.admissionNo).includes(q)
      );
    });
  }, [admissions, currentUser.id, searchQuery]);

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 flex items-center gap-2.5">
            <GraduationCap className="w-6 h-6 text-primary-600" />
            <span>My Admissions</span>
            <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-primary-50 text-primary-700 border border-primary-200">
              {myAdmissions.length}
            </span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            Track student enrollments and admissions registered by you
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsAddModalOpen(true)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-xs sm:text-sm font-bold shadow-sm transition-all cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>New Admission</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search by student name, course, or admission no..."
          className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-200 bg-white text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500"
        />
      </div>

      {/* Admissions List */}
      {myAdmissions.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-10 text-center">
          <GraduationCap className="w-10 h-10 text-slate-300 mx-auto mb-3" />
          <h3 className="text-sm font-bold text-slate-700">No admissions found</h3>
          <p className="text-xs text-slate-500 mt-1">
            Click &ldquo;New Admission&rdquo; to record a student enrollment.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {myAdmissions.map((adm) => (
            <div
              key={adm.id}
              className="bg-white rounded-2xl border border-slate-200 p-4 shadow-2xs hover:shadow-sm transition-all flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-700">
                    #{adm.admissionNo}
                  </span>
                  <button
                    type="button"
                    onClick={() => deleteAdmission(adm.id)}
                    title="Delete admission"
                    className="p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                <h3 className="text-base font-bold text-slate-900 mt-2">{adm.studentName}</h3>
                <div className="flex items-center gap-1.5 text-xs font-semibold text-primary-600 mt-1">
                  <BookOpen className="w-3.5 h-3.5 flex-none" />
                  <span>{adm.courseName}</span>
                </div>

                <div className="mt-3 space-y-1.5 text-xs text-slate-600">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-slate-400" />
                    <span>{adm.admissionDate}</span>
                  </div>
                  {adm.batchTiming && (
                    <div className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-slate-400" />
                      <span>{adm.batchTiming}</span>
                    </div>
                  )}
                  {adm.studentPhone && (
                    <div className="flex items-center gap-2">
                      <Phone className="w-3.5 h-3.5 text-slate-400" />
                      <span>{adm.studentPhone}</span>
                    </div>
                  )}
                  {adm.studentEmail && (
                    <div className="flex items-center gap-2">
                      <Mail className="w-3.5 h-3.5 text-slate-400" />
                      <span className="truncate">{adm.studentEmail}</span>
                    </div>
                  )}
                </div>
              </div>

              {adm.feesPaid && (
                <div className="pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs">
                  <span className="text-slate-500">Fees Paid</span>
                  <span className="font-bold text-emerald-700">{adm.feesPaid}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      <AddAdmissionModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        defaultStaffId={currentUser.id}
      />
    </div>
  );
};
