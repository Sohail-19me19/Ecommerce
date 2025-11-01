"use client";

import React, { useState } from "react";
import { Tabs } from "antd";
import {
  ChangeAddress,
  ChangeImage,
  ChangeInfo,
  ChangePassword,
  ChangePayment,
} from "./(components)";

const EditProfile = () => {
  const [activeTab, setActiveTab] = useState<"image" | "info" | "password">(
    "image",
  );

  const handleChange = (key: string) => {
    setActiveTab(key as "image" | "info" | "password");
  };

  return (
    <div className="px-4 py-6 sm:px-6 md:px-8 lg:px-12">
      <Tabs
        activeKey={activeTab}
        onChange={handleChange}
        items={[
          {
            label: "Change Image",
            key: "image",
            children: <ChangeImage />,
          },
          {
            label: "Change Info",
            key: "info",
            children: <ChangeInfo />,
          },
          {
            label: "Change Password",
            key: "password",
            children: <ChangePassword />,
          },
          {
            label: "Change Address",
            key: "address",
            children: <ChangeAddress />,
          },
          {
            label: "Change Payment-Method",
            key: "payment",
            children: <ChangePayment />,
          },
        ]}
        className="profile-settings-tabs"
      />
    </div>
  );
};

export default EditProfile;
