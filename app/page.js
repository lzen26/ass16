'use client'
import React from "react";
import { Tabs, Collapse, Typography } from "antd";

const { Panel } = Collapse;
const { Paragraph, Title } = Typography;

export default function TabsCollapse() {
  const items = [
    {
      key: "1",
      label: "Profile",
      children: (
        <Paragraph style={{ color: "#475569" }}>
          This is your <strong>Profile</strong> halo saya seorang event organisizer pemula
        </Paragraph>
      ),
    },
    {
      key: "2",
      label: "need something?",
      children: (
        <Paragraph style={{ color: "#475569" }}>
          Manage your <strong>how can i help</strong> saya membantu anda dalam me manage acara
        </Paragraph>
      ),
    },
    {
      key: "3",
      label: "Help",
      children: (
        <Collapse
          accordion
          style={{
            background: "#ffffff",
            borderRadius: 8,
            border: "1px solid #e2e8f0",
          }}
        >
          <Panel header="testi 1" key="1">
            <Paragraph style={{ color: "#475569" }}>
              kontak kapan saja jika membutuhkan
            </Paragraph>
          </Panel>
          <Panel header="testi 2" key="2">
            <Paragraph style={{ color: "#475569" }}>
              pernah me manage beberapa acara
            </Paragraph>
          </Panel>
        </Collapse>
      ),
    },
  ];

  return (
    <div
      style={{
        maxWidth: 700,
        margin: "50px auto",
        padding: 30,
        background: "#f9fafb",
        borderRadius: 12,
        boxShadow: "0 4px 10px rgba(0, 0, 0, 0.05)",
      }}
    >
      <Title level={3} style={{ textAlign: "center", color: "#334155" }}>
        simple event organisizer
      </Title>

      <Tabs defaultActiveKey="1" centered items={items} />
    </div>
  );
}
