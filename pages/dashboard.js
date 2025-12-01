import { useState, useEffect, useContext } from 'react';
import { Card, List, Layout, Menu, Skeleton } from 'antd';
import { AppContext } from '../context/AppContext';
import Link from 'next/link';
import { HomeOutlined, DashboardOutlined, BookOutlined } from '@ant-design/icons';

const { Content, Sider } = Layout;

export default function Dashboard({ totalBooks, categories }) {
  const { theme } = useContext(AppContext);
  const [randomBook, setRandomBook] = useState(null);
  const [loadingRandom, setLoadingRandom] = useState(true);

  useEffect(() => {
    const fetchRandomBook = async () => {
      try {
        const res = await fetch('https://dummyjson.com/products?limit=1&skip=' + Math.floor(Math.random() * 100));
        const data = await res.json();
        setRandomBook(data.products[0]);
      } catch (error) {
        console.error('Error fetching random book:', error);
      } finally {
        setLoadingRandom(false);
      }
    };
    fetchRandomBook();
  }, []);

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider width={200} style={{ background: theme === 'dark' ? '#001529' : '#fff' }}>
        <Menu
          mode="inline"
          defaultSelectedKeys={['dashboard']}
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
        <Content style={{
          padding: '24px',
          background: theme === 'dark' ? 'linear-gradient(135deg, #333 0%, #000 100%)' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          minHeight: '100vh'
        }}>
          <h1 style={{
            color: theme === 'dark' ? '#fff' : '#fff',
            textAlign: 'center',
            marginBottom: '40px',
            fontSize: '2.5rem',
            fontWeight: 'bold',
            textShadow: '2px 2px 4px rgba(0,0,0,0.5)'
          }}>Dashboard</h1>
          <div style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '24px',
            justifyContent: 'center',
            alignItems: 'stretch'
          }}>
            <Card
              title={<span style={{ color: theme === 'dark' ? '#fff' : '#333' }}>Total Books</span>}
              style={{
                width: 350,
                background: theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.9)',
                border: 'none',
                borderRadius: '15px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
                backdropFilter: 'blur(10px)'
              }}
              headStyle={{ background: 'transparent', borderBottom: 'none' }}
            >
              <p style={{
                fontSize: '48px',
                fontWeight: 'bold',
                color: theme === 'dark' ? '#fff' : '#333',
                textAlign: 'center',
                margin: 0
              }}>{totalBooks}</p>
            </Card>
            <Card
              title={<span style={{ color: theme === 'dark' ? '#fff' : '#333' }}>Categories</span>}
              style={{
                width: 350,
                background: theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.9)',
                border: 'none',
                borderRadius: '15px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
                backdropFilter: 'blur(10px)'
              }}
              headStyle={{ background: 'transparent', borderBottom: 'none' }}
            >
              <List
                size="small"
                dataSource={categories}
                renderItem={(item) => <List.Item style={{ color: theme === 'dark' ? '#fff' : '#333' }}>{item.name}</List.Item>}
                style={{ color: theme === 'dark' ? '#fff' : '#333' }}
              />
            </Card>
            <Card
              title={<span style={{ color: theme === 'dark' ? '#fff' : '#333' }}>Random Book of the Day</span>}
              style={{
                width: 350,
                background: theme === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.9)',
                border: 'none',
                borderRadius: '15px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
                backdropFilter: 'blur(10px)'
              }}
              headStyle={{ background: 'transparent', borderBottom: 'none' }}
            >
              {loadingRandom ? (
                <Skeleton active />
              ) : randomBook ? (
                <div style={{ textAlign: 'center' }}>
                  <img
                    src={randomBook.thumbnail}
                    alt={randomBook.title}
                    style={{
                      width: '100%',
                      height: '200px',
                      objectFit: 'cover',
                      borderRadius: '10px',
                      marginBottom: '16px'
                    }}
                  />
                  <h3 style={{ color: theme === 'dark' ? '#fff' : '#333', margin: '8px 0' }}>{randomBook.title}</h3>
                  <p style={{
                    fontSize: '18px',
                    fontWeight: 'bold',
                    color: theme === 'dark' ? '#fff' : '#333',
                    margin: 0
                  }}>${randomBook.price}</p>
                </div>
              ) : (
                <p style={{ color: theme === 'dark' ? '#fff' : '#333', textAlign: 'center' }}>No book available</p>
              )}
            </Card>
          </div>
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
  const booksData = await booksRes.json();
  const categories = await categoriesRes.json();
  const totalBooks = booksData.total;

  return {
    props: {
      totalBooks,
      categories,
    },
  };
}
