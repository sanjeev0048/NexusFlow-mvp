import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  pageSize: number;
  onPageChange: (page: number) => void;
}

export const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  totalItems,
  pageSize,
  onPageChange,
}) => {
  if (totalItems === 0) return null;

  const start = (currentPage - 1) * pageSize + 1;
  const end = Math.min(currentPage * pageSize, totalItems);

  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-4 py-3 border-t border-[#272437] bg-[#11111B]/80 text-xs text-[#9292A5]">
      <div>
        Showing <span className="font-semibold text-[#F8FAFC]">{start}</span> to{' '}
        <span className="font-semibold text-[#F8FAFC]">{end}</span> of{' '}
        <span className="font-semibold text-[#F8FAFC]">{totalItems}</span> results
      </div>
      <div className="flex items-center gap-1.5">
        <button
          onClick={() => onPageChange(Math.max(1, currentPage - 1))}
          disabled={currentPage <= 1}
          className="px-2.5 py-1.5 rounded-lg border border-[#272437] bg-[#171522] text-[#F8FAFC] hover:border-[#8B5CF6]/50 disabled:opacity-40 disabled:pointer-events-none transition flex items-center gap-1"
        >
          <ChevronLeft className="w-3.5 h-3.5" />
          <span>Prev</span>
        </button>
        {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((page) => (
          <button
            key={page}
            onClick={() => onPageChange(page)}
            className={`w-7 h-7 rounded-lg text-xs font-medium transition ${
              page === currentPage
                ? 'bg-[#8B5CF6] text-white shadow-glow-primary'
                : 'bg-[#171522] border border-[#272437] text-[#9292A5] hover:text-[#F8FAFC] hover:border-[#8B5CF6]/40'
            }`}
          >
            {page}
          </button>
        ))}
        <button
          onClick={() => onPageChange(Math.min(totalPages, currentPage + 1))}
          disabled={currentPage >= totalPages}
          className="px-2.5 py-1.5 rounded-lg border border-[#272437] bg-[#171522] text-[#F8FAFC] hover:border-[#8B5CF6]/50 disabled:opacity-40 disabled:pointer-events-none transition flex items-center gap-1"
        >
          <span>Next</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
};
