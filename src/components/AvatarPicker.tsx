"use client";

import { useState } from "react";

export const avatars = [
  "/avatars/avatar1.jpg",
  "/avatars/avatar2.jpg",
  "/avatars/avatar3.jpg",
  "/avatars/avatar4.jpg",
  "/avatars/avatar5.jpg",
  "/avatars/avatar6.jpg",
  "/avatars/avatar7.jpg",
  "/avatars/avatar8.jpg",
  "/avatars/avatar9.jpg",
  "/avatars/avatar10.jpg",
  "/avatars/avatar11.jpg",
  "/avatars/avatar12.jpg",
];

const AvatarPicker = () => {
  const [selected, setSelected] = useState<string | null>(null);

  return (
    <div className="grid grid-cols-4 gap-4 mt-4">
      {avatars.map((avatar) => (
        <button
          key={avatar}
          type="button"
          onClick={() => {
            setSelected(avatar);
          }}
          className={`
            size-16 md:size-20 lg:size-22 rounded-full overflow-hidden border-2
            flex items-center justify-center transition
            ${
              selected === avatar
                ? "border-active shadow-lg"
                : "border-transparent"
            }
          `}
        >
          <img
            src={avatar}
            alt="Avatar option"
            className="w-full h-full object-cover"
          />
        </button>
      ))}
    </div>
  );
};

export default AvatarPicker;
