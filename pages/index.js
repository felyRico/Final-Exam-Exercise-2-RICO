import Link from 'next/link';
import React, { useContext } from 'react';
import { Layout, Menu, Button } from 'antd';
import { HomeOutlined, DashboardOutlined, BookOutlined } from '@ant-design/icons';
import { AppContext } from '../context/AppContext';

const { Sider, Content } = Layout;

export default function Home() {
  const { toggleTheme, theme } = useContext(AppContext);

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider width={200} style={{ background: theme === 'dark' ? '#001529' : '#fff' }}>
        <Menu
          mode="inline"
          defaultSelectedKeys={['home']}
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
          padding: '50px 24px',
          background: theme === 'dark' ? 'linear-gradient(135deg, #333 0%, #000 100%)' : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center'
        }}>
          <div style={{
            textAlign: 'center',
            borderRadius: '15px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
            background: theme === 'dark' ? '#000' : 'rgba(255,255,255,0.95)',
            color: theme === 'dark' ? '#fff' : '#333',
            padding: '40px',
            maxWidth: '500px',
            width: '100%'
          }}>
            <img src="https://media1.tenor.com/m/xwrEEmNxv5gAAAAC/march-7th-evernight.gif" alt="image" style={{ height: '80px', borderRadius: '25px', marginBottom: '20px' }} />
            <h1 style={{ color: theme === 'dark' ? '#fff' : '#333', marginBottom: '16px' }}>
              Book Manager
            </h1>
            <p style={{ fontSize: '18px', color: theme === 'dark' ? '#ccc' : '#666', marginBottom: '30px' }}>
              This reminds me, I should buy more bo- wait, where are the books?
            </p>
            <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexDirection: 'column', alignItems: 'center' }}>
              <Link href="/books" passHref>
                <Button type="primary" size="large" style={{ height: '50px', fontSize: '16px', borderRadius: '25px', padding: '0 40px' }}>
                  Explore Books
                </Button>
              </Link>
              <Button size="small" onClick={toggleTheme} style={{ marginTop: '20px' }}>
                Toggle Theme
              </Button>
            </div>
          </div>
        </Content>
      </Layout>
    </Layout>
  );
}
