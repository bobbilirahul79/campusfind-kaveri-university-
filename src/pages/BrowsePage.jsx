import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { getSafeItemView, usePortal } from '../context/PortalContext';
import { CAMPUS_LOCATIONS, ITEM_CATEGORIES, ITEM_STATUSES, PAGE_SIZE } from '../lib/constants';
import ItemCard from '../components/ItemCard';
import ItemDetailModal from '../components/ItemDetailModal';
import ClaimModal from '../components/ClaimModal';


export default function BrowsePage() {
  const { lostItems, foundItems, currentUser } = usePortal();
  const [searchParams, setSearchParams] = useSearchParams();

  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [debouncedQuery, setDebouncedQuery] = useState(searchParams.get('q') || '');
  const [typeFilter, setTypeFilter] = useState(searchParams.get('type') || 'all');
  const [categoryFilter, setCategoryFilter] = useState(searchParams.get('category') || 'all');
  const [locationFilter, setLocationFilter] = useState('all');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('recent');
  const [page, setPage] = useState(1);

  const [selectedItem, setSelectedItem] = useState(null);
  const [claimItem, setClaimItem] = useState(null);

  const queryDebounce = useRef(null);

  // Sync URL params on mount
  useEffect(() => {
    const qParam = searchParams.get('q');
    const catParam = searchParams.get('category');
    if (qParam !== null) setQuery(qParam);
    if (catParam !== null) setCategoryFilter(catParam);
  }, [searchParams]);

  // Debounce search input
  useEffect(() => {
    if (queryDebounce.current) clearTimeout(queryDebounce.current);
    queryDebounce.current = setTimeout(() => {
      setDebouncedQuery(query);
      setPage(1);
    }, 350);
    return () => {
      if (queryDebounce.current) clearTimeout(queryDebounce.current);
    };
  }, [query]);

  const filteredItems = useMemo(() => {
    const combined = [...lostItems, ...foundItems]
      .filter((item) => item.isApproved && item.status !== 'Closed')
      .map((item) => getSafeItemView(item, currentUser));

    const q = debouncedQuery.trim().toLowerCase();

    const list = combined.filter((item) => {
      if (typeFilter !== 'all' && item.type !== typeFilter) return false;
      if (categoryFilter !== 'all' && item.category !== categoryFilter) return false;
      if (locationFilter !== 'all' && item.location !== locationFilter) return false;
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      if (q) {
        const hay = `${item.itemName} ${item.description} ${item.category} ${item.location}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    list.sort((a, b) => {
      if (sortBy === 'oldest') return new Date(a.createdAt) - new Date(b.createdAt);
      if (sortBy === 'eventDate') return new Date(b.date) - new Date(a.date);
      return new Date(b.createdAt) - new Date(a.createdAt);
    });

    return list;
  }, [
    lostItems,
    foundItems,
    currentUser,
    debouncedQuery,
    typeFilter,
    categoryFilter,
    locationFilter,
    statusFilter,
    sortBy,
  ]);

  const totalPages = Math.max(1, Math.ceil(filteredItems.length / PAGE_SIZE));
  const currentPageItems = useMemo(() => {
    const start = (page - 1) * PAGE_SIZE;
    return filteredItems.slice(start, start + PAGE_SIZE);
  }, [filteredItems, page]);

  // Reset page when filters change
  useEffect(() => {
    setPage(1);
  }, [typeFilter, categoryFilter, locationFilter, statusFilter, sortBy, debouncedQuery]);

  const clearFilters = () => {
    setQuery('');
    setDebouncedQuery('');
    setTypeFilter('all');
    setCategoryFilter('all');
    setLocationFilter('all');
    setStatusFilter('all');
    setSortBy('recent');
    setPage(1);
    setSearchParams({});
  };

  const goToPage = (nextPage) => {
    if (nextPage < 1 || nextPage > totalPages) return;
    setPage(nextPage);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-purple-600">
            CampusFind Directory
          </span>
          <h1 className="mt-1 text-3xl font-extrabold text-slate-900">
            Search Lost &amp; Found Belongings
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Filter across all Kaveri University buildings, categories, and item statuses.
          </p>
        </div>
        <div className="text-sm font-semibold text-slate-600">
          Showing <span className="text-blue-700 font-extrabold">{filteredItems.length}</span>{' '}
          matching items
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="grid gap-3.5 md:grid-cols-12">
          {/* Search by name */}
          <div className="relative md:col-span-4">
            <Search className="absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onBlur={() => setSearchParams((prev) => {
                const next = new URLSearchParams(prev);
                if (query.trim()) next.set('q', query.trim()); else next.delete('q');
                return next.toString();
              })}
              placeholder="Search items by name or keyword..."
              className="w-full rounded-xl border border-slate-200 py-2.5 pl-10 pr-3.5 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
            />
          </div>

          {/* Lost / Found Type */}
          <div className="md:col-span-2">
            <select
              value={typeFilter}
              onChange={(e) => {
                setTypeFilter(e.target.value);
                setSearchParams((prev) => {
                  const next = new URLSearchParams(prev);
                  next.set('type', e.target.value);
                  return next.toString();
                });
              }}
              aria-label="Filter by lost or found status"
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            >
              <option value="all">Lost &amp; Found (All)</option>
              <option value="lost">Lost Items Only</option>
              <option value="found">Found Items Only</option>
            </select>
          </div>

          {/* Category */}
          <div className="md:col-span-2">
            <select
              value={categoryFilter}
              onChange={(e) => {
                setCategoryFilter(e.target.value);
                setSearchParams((prev) => {
                  const next = new URLSearchParams(prev);
                  next.set('category', e.target.value);
                  return next.toString();
                });
              }}
              aria-label="Filter by category"
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            >
              <option value="all">All Categories</option>
              {ITEM_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>
          </div>

          {/* Location */}
          <div className="md:col-span-2">
            <select
              value={locationFilter}
              onChange={(e) => setLocationFilter(e.target.value)}
              aria-label="Filter by campus location"
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            >
              <option value="all">All Locations</option>
              {CAMPUS_LOCATIONS.map((loc) => (
                <option key={loc} value={loc}>{loc}</option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <div className="md:col-span-2">
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Sort items"
              className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500"
            >
              <option value="recent">Sort: Recently Reported</option>
              <option value="eventDate">Sort: Lost/Found Date</option>
              <option value="oldest">Sort: Oldest First</option>
            </select>
          </div>
        </div>

        {/* Status Filter Pills + Reset */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-3.5">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 inline-flex items-center gap-1 text-xs font-bold text-slate-500">
              <SlidersHorizontal className="h-3.5 w-3.5" /> Status:
            </span>
            <button
              type="button"
              onClick={() => setStatusFilter('all')}
              className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                statusFilter === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              All Active
            </button>
            {ITEM_STATUSES.filter((s) => s !== 'Closed').map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                  statusFilter === st
                    ? 'bg-purple-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={clearFilters}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-blue-700"
          >
            <RotateCcw className="h-3.5 w-3.5" /> Reset Filters
          </button>
        </div>
      </div>

      {/* Results Grid */}
      <div className="mt-7">
        {filteredItems.length === 0 ? (
          <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-12 text-center">
            <Filter className="mx-auto h-10 w-10 text-slate-300" />
            <h3 className="mt-3 text-lg font-bold text-slate-900">No Matching Items Found</h3>
            <p className="mt-1 text-sm text-slate-500">
              Try adjusting your search keywords, campus location, or category filters.
            </p>
            <button
              type="button"
              onClick={clearFilters}
              className="mt-4 rounded-xl campus-gradient px-5 py-2 text-xs font-bold text-white"
            >
              Show All Items
            </button>
          </div>
        ) : (
          <>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {currentPageItems.map((item) => (
                <ItemCard
                  key={item.id}
                  item={item}
                  onView={setSelectedItem}
                  onClaim={setClaimItem}
                />
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-8 flex items-center justify-between gap-4">
                <div className="text-xs text-slate-500">
                  Page <strong>{page}</strong> of <strong>{totalPages}</strong>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => goToPage(page - 1)}
                    disabled={page === 1}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold transition disabled:opacity-50 disabled:pointer-events-none"
                  >
                    Prev
                  </button>
                  {[1, 2, 3, 4, 5].map((n) => {
                    const show = n === 1 || n === totalPages || (n >= page - 1 && n <= page + 1);
                    if (!show) return null;
                    if (n === 0 || n === totalPages + 1) return <span key={n}>…</span>;
                    return (
                      <button
                        key={n}
                        type="button"
                        onClick={() => goToPage(n)}
                        className={`rounded-xl px-3 py-2 text-xs font-semibold transition ${
                          page === n
                            ? 'campus-gradient text-white'
                            : 'bg-slate-50 text-slate-600 border border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {n}
                      </button>
                    );
                  })}
                  <button
                    type="button"
                    onClick={() => goToPage(page + 1)}
                    disabled={page === totalPages}
                    className="rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold transition disabled:opacity-50 disabled:pointer-events-none"
                  >
                    Next
                  </button>
                </div>
              </div>
            )}
          </>
        )}
      </div>

      <ItemDetailModal
        item={selectedItem}
        onClose={() => setSelectedItem(null)}
        onRequestClaim={(item) => {
          setSelectedItem(null);
          setClaimItem(item);
        }}
      />
      <ClaimModal item={claimItem} onClose={() => setClaimItem(null)} />
    </div>
  );
}
