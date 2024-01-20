"use client";
import React, { useState } from "react";
import Image from "next/image";
import { Drawer, Text } from "@mantine/core";
import NotificationBell from "@/public/icons/notification.svg";

const Notification = () => {
    const [drawerOpen, setDrawerOpen] = useState(false);
    const handleOpenDrawer = () => {
        setDrawerOpen(true);
    };

    const handleCloseDrawer = () => {
        setDrawerOpen(false);
    };
    return (
        <>
            <div className="cursor-pointer">
                <Image
                    src={NotificationBell}
                    alt="Notification Bell Icon"
                    className=""
                    onClick={handleOpenDrawer}
                />
            </div>
            <Drawer
                opened={drawerOpen}
                onClose={handleCloseDrawer}
                title="My Profile"
                size={300}
                position="right">
                <Text size="sm">No notifications yet !</Text>
            </Drawer>
        </>
    );
};

export default Notification;
