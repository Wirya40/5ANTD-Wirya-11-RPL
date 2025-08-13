"use client";

import React from "react";
import { Typography, Divider, Button, Space } from "antd";

const { Title, Paragraph } = Typography;

export default function Page() {
  return (
    <div style={{ maxWidth: 500, margin: "0 auto", padding: 24 }}>
      {/* Title */}
      <Title level={2}>Emergency Contacts</Title>

      {/* Contact 1 */}
      <Paragraph>
        <strong>Jonathan</strong> — +62 812 3456 7890
      </Paragraph>
      <Space>
        <Button type="primary">Call</Button>
        <Button danger>Delete</Button>
      </Space>

      <Divider />

      {/* Contact 2 */}
      <Paragraph>
        <strong>Anton</strong> — +62 811 2233 4455
      </Paragraph>
      <Space>
        <Button type="primary">Call</Button>
        <Button danger>Delete</Button>
      </Space>

      <Divider />

      {/* Bonus: Back Button */}
      <div style={{ marginTop: 16 }}>
        <Button ghost>Back</Button>
      </div>
    </div>
  );
}
