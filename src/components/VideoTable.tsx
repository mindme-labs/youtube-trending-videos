import React, { useState, useMemo } from 'react'
import {
  useReactTable,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  ColumnDef,
  flexRender,
  SortingState,
  ColumnFiltersState,
} from '@tanstack/react-table'
import { YouTubeVideo } from '../types/youtube'
import { 
  ChevronUp, 
  ChevronDown, 
  ExternalLink, 
  Filter,
  X,
  Search
} from 'lucide-react'
import { format } from 'date-fns'

interface VideoTableProps {
  videos: YouTubeVideo[]
}

export const VideoTable: React.FC<VideoTableProps> = ({ videos }) => {
  const [sorting, setSorting] = useState<SortingState>([])
  const [columnFilters, setColumnFilters] = useState<ColumnFiltersState>([])
  const [globalFilter, setGlobalFilter] = useState('')
  const [showFilters, setShowFilters] = useState(false)

  const formatNumber = (num: number): string => {
    if (num >= 1_000_000_000) {
      return `${(num / 1_000_000_000).toFixed(1)}B`
    } else if (num >= 1_000_000) {
      return `${(num / 1_000_000).toFixed(1)}M`
    } else if (num >= 1_000) {
      return `${(num / 1_000).toFixed(1)}K`
    }
    return num.toLocaleString()
  }

  const formatDate = (dateString: string): string => {
    try {
      return format(new Date(dateString), 'MMM dd, yyyy')
    } catch {
      return dateString
    }
  }

  const columns = useMemo<ColumnDef<YouTubeVideo>[]>(
    () => [
      {
        accessorKey: 'id',
        header: 'Video ID',
        cell: ({ row }) => (
          <div className="font-mono text-xs max-w-20 truncate">
            {row.getValue('id')}
          </div>
        ),
      },
      {
        accessorKey: 'title',
        header: 'Video Title',
        cell: ({ row }) => (
          <div className="max-w-60">
            <a
              href={row.original.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-800 hover:underline line-clamp-2 text-sm"
              title={row.getValue('title')}
            >
              {row.getValue('title')}
            </a>
          </div>
        ),
      },
      {
        accessorKey: 'link',
        header: 'Video Link',
        cell: ({ row }) => (
          <a
            href={row.getValue('link')}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-800 flex items-center"
          >
            <ExternalLink className="h-4 w-4" />
          </a>
        ),
      },
      {
        accessorKey: 'duration',
        header: 'Duration',
        cell: ({ row }) => (
          <span className="font-mono text-sm">{row.getValue('duration')}</span>
        ),
      },
      {
        accessorKey: 'isShort',
        header: 'Short',
        cell: ({ row }) => (
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
            row.getValue('isShort') 
              ? 'bg-green-100 text-green-800' 
              : 'bg-gray-100 text-gray-800'
          }`}>
            {row.getValue('isShort') ? 'Yes' : 'No'}
          </span>
        ),
      },
      {
        accessorKey: 'publishedAt',
        header: 'Published',
        cell: ({ row }) => formatDate(row.getValue('publishedAt')),
      },
      {
        accessorKey: 'viewCount',
        header: 'Views',
        cell: ({ row }) => formatNumber(row.getValue('viewCount')),
      },
      {
        accessorKey: 'likeCount',
        header: 'Likes',
        cell: ({ row }) => formatNumber(row.getValue('likeCount')),
      },
      {
        accessorKey: 'commentCount',
        header: 'Comments',
        cell: ({ row }) => formatNumber(row.getValue('commentCount')),
      },
      {
        accessorKey: 'engagementRate',
        header: 'ER (%)',
        cell: ({ row }) => `${row.getValue('engagementRate')}%`,
      },
      {
        accessorKey: 'channelId',
        header: 'Channel ID',
        cell: ({ row }) => (
          <div className="font-mono text-xs max-w-20 truncate">
            {row.getValue('channelId')}
          </div>
        ),
      },
      {
        accessorKey: 'channelTitle',
        header: 'Channel Title',
        cell: ({ row }) => (
          <div className="max-w-40">
            <a
              href={row.original.channelLink}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-800 hover:underline truncate block text-sm"
              title={row.getValue('channelTitle')}
            >
              {row.getValue('channelTitle')}
            </a>
          </div>
        ),
      },
      {
        accessorKey: 'channelSubscribers',
        header: 'Subscribers',
        cell: ({ row }) => formatNumber(row.getValue('channelSubscribers')),
      },
      {
        accessorKey: 'channelViews',
        header: 'Channel Views',
        cell: ({ row }) => formatNumber(row.getValue('channelViews')),
      },
      {
        accessorKey: 'viewsToSubscribersRatio',
        header: 'Views/Subs Ratio',
        cell: ({ row }) => (row.getValue('viewsToSubscribersRatio') as number).toFixed(1),
      },
      {
        accessorKey: 'channelCreatedAt',
        header: 'Channel Created',
        cell: ({ row }) => {
          const date = row.getValue('channelCreatedAt') as string
          return date ? formatDate(date) : '-'
        },
      },
      {
        accessorKey: 'category',
        header: 'Category',
        cell: ({ row }) => (
          <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-md text-xs font-medium">
            {row.getValue('category')}
          </span>
        ),
      },
      {
        accessorKey: 'channelLink',
        header: 'Channel Link',
        cell: ({ row }) => (
          <a
            href={row.getValue('channelLink')}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-800 flex items-center"
          >
            <ExternalLink className="h-4 w-4" />
          </a>
        ),
      },
    ],
    []
  )

  const table = useReactTable({
    data: videos,
    columns,
    state: {
      sorting,
      columnFilters,
      globalFilter,
    },
    onSortingChange: setSorting,
    onColumnFiltersChange: setColumnFilters,
    onGlobalFilterChange: setGlobalFilter,
    getCoreRowModel: getCoreRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    getSortedRowModel: getSortedRowModel(),
  })

  const categories = useMemo(() => {
    const categorySet = new Set(videos.map(video => video.category))
    return Array.from(categorySet).sort()
  }, [videos])

  const clearFilters = () => {
    setGlobalFilter('')
    setColumnFilters([])
  }

  if (videos.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">No videos to display</p>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-lg shadow">
      {/* Search and Filter Controls */}
      <div className="p-4 border-b border-gray-200">
        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="h-4 w-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                value={globalFilter ?? ''}
                onChange={(e) => setGlobalFilter(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Search all columns..."
              />
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex items-center px-3 py-2 text-sm border rounded-lg transition-colors ${
                showFilters ? 'bg-blue-50 border-blue-300 text-blue-700' : 'border-gray-300 text-gray-700 hover:bg-gray-50'
              }`}
            >
              <Filter className="h-4 w-4 mr-1" />
              Filters
            </button>
            
            {(columnFilters.length > 0 || globalFilter) && (
              <button
                onClick={clearFilters}
                className="flex items-center px-3 py-2 text-sm text-red-600 border border-red-300 rounded-lg hover:bg-red-50 transition-colors"
              >
                <X className="h-4 w-4 mr-1" />
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Advanced Filters */}
        {showFilters && (
          <div className="mt-4 p-4 bg-gray-50 rounded-lg">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Category
                </label>
                <select
                  onChange={(e) => {
                    const value = e.target.value
                    table.getColumn('category')?.setFilterValue(value === 'all' ? '' : value)
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Categories</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Video Type
                </label>
                <select
                  onChange={(e) => {
                    const value = e.target.value
                    if (value === 'all') {
                      table.getColumn('isShort')?.setFilterValue('')
                    } else {
                      table.getColumn('isShort')?.setFilterValue(value === 'short')
                    }
                  }}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Videos</option>
                  <option value="short">Short Videos</option>
                  <option value="long">Long Videos</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Channel Title
                </label>
                <input
                  placeholder="Filter by channel..."
                  onChange={(e) => table.getColumn('channelTitle')?.setFilterValue(e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50">
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th
                    key={header.id}
                    className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100"
                    onClick={header.column.getToggleSortingHandler()}
                  >
                    <div className="flex items-center space-x-1">
                      <span>
                        {header.isPlaceholder
                          ? null
                          : flexRender(header.column.columnDef.header, header.getContext())}
                      </span>
                      <div className="flex flex-col">
                        {{
                          asc: <ChevronUp className="h-3 w-3" />,
                          desc: <ChevronDown className="h-3 w-3" />,
                        }[header.column.getIsSorted() as string] ?? (
                          <div className="h-3 w-3 opacity-0 group-hover:opacity-50">
                            <ChevronUp className="h-3 w-3" />
                          </div>
                        )}
                      </div>
                    </div>
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {table.getRowModel().rows.map((row) => (
              <tr key={row.id} className="hover:bg-gray-50">
                {row.getVisibleCells().map((cell) => (
                  <td key={cell.id} className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                    {flexRender(cell.column.columnDef.cell, cell.getContext())}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Table Info */}
      <div className="px-4 py-3 bg-gray-50 border-t border-gray-200">
        <div className="flex items-center justify-between text-sm text-gray-700">
          <span>
            Showing {table.getFilteredRowModel().rows.length} of {videos.length} videos
          </span>
          {table.getFilteredRowModel().rows.length !== videos.length && (
            <span className="text-blue-600">
              {videos.length - table.getFilteredRowModel().rows.length} videos filtered out
            </span>
          )}
        </div>
      </div>
    </div>
  )
}
