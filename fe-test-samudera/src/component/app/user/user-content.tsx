"use client"

import { Button, Flex, Input, Table, TableProps } from 'antd'
import React, { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { getUserFormatted } from '@/service/user/service'
import { IUser } from '@/service/user/interface'

const columns: TableProps<IUser>['columns'] = [
  { title: 'Nama', dataIndex: 'name', key: 'name' },
  { title: 'Email', dataIndex: 'email', key: 'email' },
  { title: 'Location', dataIndex: 'location', key: 'location' },
  { title: 'Umur', dataIndex: 'age', key: 'age' },
  { title: 'Nomor Telepon', dataIndex: 'phone', key: 'phone' },
  { title: 'Ponsel', dataIndex: 'cell', key: 'cell' },
]

export default function UserContent() {
  const [search, setSearch] = useState('')
  const [searchQuery, setSearchQuery] = useState('')

  const { data: userData } = useQuery({
    queryKey: ['get-formatted-user'],
    queryFn: () => getUserFormatted({ results: 10, page: 1 }),
    select: (res) => res?.data,
    staleTime: 1000 * 60 * 5,
  })

  const handleSearchButton = () => {
    setSearchQuery(search)
  }

  const filteredData = userData?.filter((user) =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div style={{ padding: '30px' }}>
      <Flex gap="middle" style={{ marginBottom: '20px' }}>
        <Input placeholder="Cari Nama User" value={search} onChange={(e) => setSearch(e.target.value)} />
        <Button type="primary" onClick={handleSearchButton}>Cari</Button>
      </Flex>
      <div>
        <Table dataSource={filteredData} columns={columns} rowKey="email" />
      </div>
    </div>
  )
}
