import React from 'react';
import { Table, Tag, Card, Button, Typography, Space } from 'antd';
import { useApplications } from '../hooks/useApplications';
import { useAuth } from '../hooks/useAuth';
import { useJobs } from '../hooks/useJobs';

const { Text } = Typography;

export const ApplicationManager = () => {
  const { applications, loading } = useApplications();
  const { jobs } = useJobs();
  const { user } = useAuth();

  // Lọc đơn của chính mình
  const myApps = applications.filter(app => app.candidateEmail === user.email);

  const columns = [
    {
      title: 'Công việc',
      key: 'job',
      render: (_, record) => {
        const job = jobs.find(j => j.id === record.jobId.toString());
        return (
          <Space direction="vertical" size={0}>
            <Text strong>{job ? job.title : `Job #${record.jobId}`}</Text>
            <Text type="secondary" style={{ fontSize: '12px' }}>{job?.company}</Text>
          </Space>
        );
      }
    },
    {
      title: 'Ngày ứng tuyển',
      dataIndex: 'appliedDate',
      key: 'appliedDate',
    },
    {
      title: 'Trạng thái',
      dataIndex: 'status',
      key: 'status',
      render: (status) => {
        const colors = { pending: 'orange', accepted: 'green', rejected: 'red' };
        const labels = { pending: 'Chờ duyệt', accepted: 'Đã nhận', rejected: 'Từ chối' };
        return <Tag color={colors[status] || 'default'}>{labels[status] || status}</Tag>;
      }
    },
    {
      title: 'Hồ sơ CV',
      dataIndex: 'resume',
      key: 'resume',
      render: (link) => (
        <Button type="link" href={link} target="_blank" rel="noopener noreferrer">
          📄 Xem CV đã nộp
        </Button>
      )
    }
  ];

  return (
    <Card title="📋 Danh sách đơn ứng tuyển của tôi">
      <Table 
        columns={columns} 
        dataSource={myApps} 
        rowKey="id" 
        loading={loading}
        pagination={{ pageSize: 8 }}
      />
    </Card>
  );
};