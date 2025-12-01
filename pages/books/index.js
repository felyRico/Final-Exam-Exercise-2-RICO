import { useState, useEffect, useContext } from 'react';
import { Table, Input, Select, Button, Layout, Menu, message } from 'antd';
import { AppContext } from '@/context/AppContext';
import Link from 'next/link';
import { HomeOutlined, DashboardOutlined, BookOutlined } from '@ant-design/icons';

const { Content, Sider } = Layout;
const { Option } = Select;

export default function Books({ books, categories }) {
  const { selectedCategory, setSelectedCategory, theme } = useContext(AppContext);
  const [filteredBooks, setFilteredBooks] = useState(books.products);
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState(selectedCategory);

  useEffect(() => {
    let filtered = books.products.filter(book =>
      book.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    if (categoryFilter) {
      filtered = filtered.filter(book => book.category === categoryFilter);
    }
    setFilteredBooks(filtered);
  }, [searchTerm, categoryFilter, books.products]);

  useEffect(() => {
    setCategoryFilter(selectedCategory);
  }, [selectedCategory]);

  const columns = [
    {
      title: 'Title',
      dataIndex: 'title',
      key: 'title',
    },
    {
      title: 'Price',
      dataIndex: 'price',
      key: 'price',
      render: (price) => `$${price}`,
    },
    {
      title: 'Brand',
      dataIndex: 'brand',
      key: 'brand',
    },
    {
      title: 'Category',
      dataIndex: 'category',
      key: 'category',
    },
    {
      title: 'Action',
      key: 'action',
      render: (_, record) => (
        <Link href={`/books/${record.id}`}>
          <Button type="primary">View Details</Button>
        </Link>
      ),
    },
  ];

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider width={200} style={{ background: theme === 'dark' ? '#001529' : '#fff' }}>
        <Menu
          mode="inline"
          defaultSelectedKeys={['books']}
          style={{ height: '100%', borderRight: 0 }}
          theme={theme === 'dark' ? 'dark' : 'light'}
        >
          <Menu.Item key="home" icon={<HomeOutlined />}>
            <Link href="/">Home</Link>
          </Menu.Item>
          <Menu.Item key="dashboard" icon={<DashboardOutlined />}>
            <Link href="/dashboard">Dashboard</Link>
          </Menu.Item>
          <Menu.Item key="books" icon={<BookOutlined />}>
            <Link href="/books">Books</Link>
          </Menu.Item>
        </Menu>
      </Sider>
      <Layout>
        <Content style={{ padding: '24px', background: theme === 'dark' ? '#000' : '#fff' }}>
          <h1 style={{ color: theme === 'dark' ? '#fff' : '#000' }}>Books List</h1>
          <div style={{ marginBottom: '16px', display: 'flex', gap: '16px' }}>
            <Input
              placeholder="Search by title"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ width: '200px' }}
            />
            <Select
              placeholder="Filter by category"
              value={categoryFilter}
              onChange={(value) => {
                setCategoryFilter(value);
                setSelectedCategory(value);
              }}
              style={{ width: '200px' }}
              allowClear
            >
              {categories.map((cat) => (
                <Option key={cat.slug} value={cat.slug}>{cat.name}</Option>
              ))}
            </Select>
          </div>
          <Table
            dataSource={filteredBooks}
            columns={columns}
            rowKey="id"
            pagination={{ pageSize: 10 }}
          />
        </Content>
      </Layout>
    </Layout>
  );
}

export async function getServerSideProps() {
  const [booksRes, categoriesRes] = await Promise.all([
    fetch('https://dummyjson.com/products'),
    fetch('https://dummyjson.com/products/categories')
  ]);
  const books = await booksRes.json();
  const categories = await categoriesRes.json();

  return {
    props: {
      books,
      categories,
    },
  };
}
