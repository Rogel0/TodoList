import React from "react";
import ImageOutlinedIcon from "@mui/icons-material/ImageOutlined";

const App = () => {
  return (
    <div className="h-screen flex flex-col pt-16 items-center bg-[#FAF0EF]">
      <div className="w-[847px] border-b-4 pb-4 border-[#B59C86]">
        <h1 className="text-6xl text-[#0B1F5A]">To do list title</h1>
      </div>
      <div className="flex flex-row w-[822px] h-[145px] rounded-full relative items-center mt-12 bg-white">
        {/* <img
          src={ImageOutlinedIcon}
          alt=""
          className="h-[145px] w-[145px] rounded-l-full"
        /> */}
        <div className="h-[145px] w-[145px] rounded-l-full flex items-center justify-center bg-[#B69D87]">
          <ImageOutlinedIcon fontSize="large" />
        </div>

        <div className="flex items-center ml-8">
          <input
            type="text"
            placeholder="Enter new task here"
            className="w-[597px] border-b-2 border-[#B59C86] p-6 absolute"
          />
        </div>
      </div>

      <div className="flex flex-row w-[822px] h-[145px] rounded-full relative items-center mt-12 bg-[#D2C9CA]">
        <div className="h-[145px] w-[145px] rounded-l-full flex items-center justify-center bg-[#B69D87]">
          <ImageOutlinedIcon fontSize="large" />
        </div>
        <div className="flex items-center ml-8">
          <input
            type="text"
            placeholder="Sample Item 1"
            className="w-[597px] border-b-2 border-[#B59C86] p-6 absolute"
          />
        </div>
      </div>

      <div className="flex flex-row w-[822px] h-[145px] rounded-full relative items-center mt-12 bg-[#D2C9CA]">
        <div className="h-[145px] w-[145px] rounded-l-full flex items-center justify-center bg-[#B69D87]">
          <ImageOutlinedIcon fontSize="large" />
        </div>
        <div className="flex items-center ml-8">
          <input
            type="text"
            placeholder="Sample Item 2"
            className="w-[597px] border-b-2 border-[#B59C86] p-6 absolute"
          />
        </div>
      </div>
    </div>
  );
};

export default App;
