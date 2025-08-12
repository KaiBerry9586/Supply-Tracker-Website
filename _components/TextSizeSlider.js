"use client";
import { useState, useEffect } from "react";
import { useTextSize } from "../contexts/TextSizeContext";

const TextSizeSlider = () => {
  const { textSize, updateTextSize } = useTextSize();
  const [sliderValue, setSliderValue] = useState(textSize);

  useEffect(() => {
    setSliderValue(textSize);
  }, [textSize]);

  const handleSliderChange = (e) => {
    const newValue = Number(e.target.value);
    setSliderValue(newValue);
    updateTextSize(newValue);
  };

  return (
    <div className="p-4">
      <label htmlFor="text-size-slider" className="block mb-2">
        Text Size: {sliderValue}%
      </label>
      <input
        type="range"
        id="text-size-slider"
        min="75"
        max="150"
        value={sliderValue}
        onChange={handleSliderChange}
        className="w-full"
      />
    </div>
  );
};

export default TextSizeSlider;
