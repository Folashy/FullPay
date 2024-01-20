"use client";
import React, { useState, useRef } from "react";
import {
    Menu,
    Button,
    Drawer,
    Modal,
    Image as MantineImage,
    Stack,
    TextInput,
    FileInput,
} from "@mantine/core";
import User from "@/public/icons/user.svg";
import Help from "@/public/icons/help-center.svg";
import Link from "next/link";

const ProfileIcon = () => {
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [modalOpen, setModalOpen] = useState(false);
    const [selectedImage, setSelectedImage] = useState<string | null>(null);
    const imageInputRef = useRef<HTMLInputElement>(null);

    const handleOpenDrawer = () => {
        setDrawerOpen(true);
    };

    const handleModalOpen = () => {
        setModalOpen(true);
    };

    const handleModalClose = () => {
        setModalOpen(false);
    };

    const handleCloseDrawer = () => {
        setDrawerOpen(false);
    };

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];

        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setSelectedImage(reader.result as string | null);
            };
            reader.readAsDataURL(file);
        } else {
            setSelectedImage(null);
        }
    };

    const handleImageInputClick = () => {
        if (imageInputRef.current) {
            imageInputRef.current.click();
        }
    };

    return (
        <>
            <Menu withArrow>
                <Menu.Target>
                    <Button className="bg-none">
                        {selectedImage ? (
                            <MantineImage
                                src={selectedImage}
                                alt="Profile"
                                width={30}
                                height={30}
                            />
                        ) : (
                            <div
                                style={{
                                    borderRadius: "50%",
                                    width: "30px",
                                    height: "30px",
                                    background:
                                        "linear-gradient(89.94deg, #002262 25.62%, #00BBFF 69.84%)",
                                }}
                                className="flex items-center justify-center cursor-pointer">
                                <div className="text-white text-lg font-semibold">
                                    A
                                </div>
                            </div>
                        )}
                    </Button>
                </Menu.Target>

                <Menu.Dropdown>
                    <Link href="#">
                        <Menu.Item
                            icon={<img src={User} alt="User Icon" />}
                            onClick={handleOpenDrawer}>
                            My Profile
                        </Menu.Item>
                    </Link>
                    <Link href="/help-center">
                        <Menu.Item
                            icon={<img src={Help} alt="Help Center Icon" />}>
                            MPay Help Center
                        </Menu.Item>
                    </Link>
                </Menu.Dropdown>
            </Menu>

            <Drawer
                opened={drawerOpen}
                onClose={handleCloseDrawer}
                title="My Profile"
                size={300}
                position="right">
                <Stack className="flex  text-center">
                    <div className="flex justify-center">
                        {/* Image input for profile picture */}
                        <input
                            type="file"
                            id="imageInput"
                            accept="image/*"
                            onChange={handleImageChange}
                            style={{ display: "none" }}
                            ref={imageInputRef}
                        />

                        {/* Clickable placeholder icon */}
                        <div
                            style={{
                                cursor: "pointer",
                                marginTop: "16px",
                                display: "flex",
                                alignItems: "center",
                            }}>
                            {selectedImage ? (
                                <MantineImage
                                    src={selectedImage}
                                    alt="Selected Profile"
                                    width={60}
                                    height={60}
                                />
                            ) : (
                                <div
                                    style={{
                                        borderRadius: "50%",
                                        width: "124px",
                                        height: "124px",
                                        background:
                                            "linear-gradient(89.94deg, #002262 25.62%, #00BBFF 69.84%)",
                                    }}
                                    className="flex items-center justify-center cursor-pointer">
                                    <div className="text-white text-lg font-semibold">
                                        A
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                    <p className="text-sm mt-5 text-[#A6B4BA]">
                        Allowed file types: png, jpg, jpeg.
                    </p>
                </Stack>
                <Stack>
                    <div className="flex justify-between mt-10">
                        <p className="text-sm text-[#170F1980]"> Full Name</p>
                        <p className="text-sm text-[#002262]">Ademola Kunle</p>
                    </div>
                    <div className="flex justify-between mt-5">
                        <p className="text-sm text-[#170F1980]">Email</p>
                        <p className="text-sm text-[#002262]">
                            ademola@gmail.com
                        </p>
                    </div>
                    <div className="flex justify-between mt-5">
                        <p className="text-sm text-[#170F1980]">Phone Number</p>
                        <p className="text-sm text-[#002262]">08012345678</p>
                    </div>
                    <div className="flex justify-between mt-5">
                        <p className="text-sm text-[#170F1980]">
                            Referral Code
                        </p>
                        <p className="text-sm text-[#002262]">MPay@Ademola</p>
                    </div>
                    <div className="flex justify-between mt-5">
                        <p className="text-sm text-[#170F1980]">
                            Referral Link
                        </p>
                        <p className="text-sm text-[#002262]">
                            MPay@Ademola.com
                        </p>
                    </div>
                </Stack>
                <div className="flex justify-end px-4">
                    <Button
                        type="submit"
                        size="sm"
                        className="mt-6 bg-primary hover:bg-[#02BCFF] font-secondary text-sm"
                        // loading={isLoading}
                        onClick={handleModalOpen}>
                        Edit Profile
                    </Button>
                </div>
                <Modal
                    opened={modalOpen}
                    onClose={handleModalClose}
                    title="Edit Profile"
                    closeOnClickOutside={false}
                    size={300}>
                    <Stack>
                        <TextInput
                            placeholder="Full Name"
                            label="Full Name"
                            size="md"
                            className="flex-grow rounded-md  mt-2"
                        />
                        <TextInput
                            placeholder="Email"
                            label="Email address"
                            size="md"
                            className="flex-grow rounded-md  mt-2"
                        />
                        <TextInput
                            placeholder="Phone number"
                            label="Phone number"
                            size="md"
                            className="flex-grow rounded-md mt-2"
                        />
                        <TextInput
                            placeholder="FD124DG"
                            disabled
                            label="Referral code"
                            size="md"
                            className="flex-grow rounded-md  mt-2"
                        />
                        <TextInput
                            placeholder="mpay.com/FD124DG"
                            disabled
                            label="Referral link"
                            size="md"
                            className="flex-grow rounded-md  mt-2"
                        />
                        <FileInput
                            label="Profle picture"
                            accept="image/*"
                            placeholder="Profile Picture"
                            size="md"
                            className="flex-grow rounded-md  mt-2"
                            onChange={handleImageInputClick}

                        />
                    </Stack>
                    <div className="flex justify-between px-4">
                        <Button
                            type="submit"
                            size="sm"
                            className="mt-6 text-primary border-primary font-secondary text-sm"
                            // loading={isLoading}
                            onClick={handleModalClose}>
                            Cancel
                        </Button>
                        <Button
                            type="submit"
                            size="sm"
                            className="mt-6 bg-primary hover:bg-[#02BCFF] font-secondary text-sm"
                            // loading={isLoading}
                            onClick={handleModalClose}>
                            Update Profile
                        </Button>
                    </div>
                </Modal>
            </Drawer>
        </>
    );
};

export default ProfileIcon;
{
    /* <TextInput
      placeholder="Phone number"
      label="Phone number"
      size="lg"
       
      className="flex-grow rounded-md mb-1 mt-4"
      {...airtimeForm.getInputProps("phone")}
    /> */
}
