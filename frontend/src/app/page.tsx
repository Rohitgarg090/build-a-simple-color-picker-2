'use client'

import React, { useState, useEffect, useCallback } from 'react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import Input from '@/components/ui/Input'
import { Modal } from '@/components/ui/Modal'
import { Badge } from '@/components/ui/Badge'
import { tokens } from '@/styles/tokens'
import { Palette, Plus, Trash, Copy } from 'lucide-react'

interface Color {
  id: string;
  hex: string;
  rgb: string;
}

interface RGB { r: number; g: number; b: number; }

// Helper functions (compacted for line limit)
function hexToRgb(hex: string): RGB | null {
  const s = /^#?([a-f\d])([a-f\d])([a-f\d])$/i; hex = hex.replace(s, (m, r, g, b) => r + r + g + g + b + b);
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result ? {
    r: parseInt(result[1], 16),
    g: parseInt(result[2], 16),
    b: parseInt(result[3], 16)
  } : null;
}

function rgbToHex(r: number, g: number, b: number): string {
  return '#' + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
}

function generateRandomHexColor(): string {
  return '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
}

function generateId(): string {
  return Math.random().toString(36).substr(2, 9);
}

export default function Home() {
  const [colors, setColors] = useState<Color[]>([]);
  const [newColorHex, setNewColorHex] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedColor, setSelectedColor] = useState<Color | null>(null);

  useEffect(() => {
    const storedColors = localStorage.getItem('colorPalette');
    if (storedColors) {
      setColors(JSON.parse(storedColors));
    } else {
      // Initialize with some default colors if none are stored
      setColors([
        { id: generateId(), hex: '#FF5733', rgb: 'rgb(255, 87, 51)' },
        { id: generateId(), hex: '#33FF57', rgb: 'rgb(51, 255, 87)' },
        { id: generateId(), hex: '#3357FF', rgb: 'rgb(51, 87, 255)' },
      ]);
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('colorPalette', JSON.stringify(colors));
  }, [colors]);

  const addColor = useCallback(() => {
    const hex = newColorHex.startsWith('#') ? newColorHex : `#${newColorHex}`;
    const rgb = hexToRgb(hex);

    if (rgb) {
      const newColor: Color = {
        id: generateId(),
        hex: hex.toUpperCase(),
        rgb: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`,
      };
      setColors((prevColors) => [...prevColors, newColor]);
      setNewColorHex('');
    } else {
      alert('Invalid HEX color format. Please use #RRGGBB or RRGGBB.');
    }
  }, [newColorHex]);

  const addRandomColor = useCallback(() => {
    const hex = generateRandomHexColor();
    const rgb = hexToRgb(hex);
    if (rgb) {
      const newColor: Color = {
        id: generateId(),
        hex: hex.toUpperCase(),
        rgb: `rgb(${rgb.r}, ${rgb.g}, ${rgb.b})`,
      };
      setColors((prevColors) => [...prevColors, newColor]);
    }
  }, []);

  const removeColor = useCallback((id: string) => {
    setColors((prevColors) => prevColors.filter((color) => color.id !== id));
  }, []);

  const openModal = useCallback((color: Color) => {
    setSelectedColor(color);
    setIsModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
    setSelectedColor(null);
  }, []);

  const copyToClipboard = useCallback((text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      alert(`${text} copied to clipboard!`);
    }).catch(err => {
      console.error('Failed to copy: ', err);
    });
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8 flex items-center justify-center">
          <Palette className="mr-3" size={36} />
          Color Palette Generator
        </h1>

        <Card className="mb-8 p-6 bg-white dark:bg-gray-800 shadow-lg rounded-lg">
          <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-4">Add New Color</h2>
          <div className="flex flex-col sm:flex-row gap-4">
            <Input
              type="text"
              placeholder="Enter HEX (e.g., #RRGGBB)"
              value={newColorHex}
              onChange={(e) => setNewColorHex(e.target.value)}
              className="flex-grow p-3 border border-gray-300 dark:border-gray-600 rounded-md bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <Button onClick={addColor} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-md flex items-center justify-center">
              <Plus className="mr-2" size={20} /> Add Color
            </Button>
            <Button onClick={addRandomColor} className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-6 rounded-md flex items-center justify-center">
              <Palette className="mr-2" size={20} /> Random Color
            </Button>
          </div>
        </Card>

        <Card className="p-6 bg-white dark:bg-gray-800 shadow-lg rounded-lg">
          <h2 className="text-2xl font-semibold text-gray-800 dark:text-white mb-4">Your Palette</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {colors.length === 0 ? (
              <p className="text-gray-600 dark:text-gray-400 col-span-full text-center">No colors in your palette. Add some!</p>
            ) : (
              colors.map((color) => (
                <div
                  key={color.id}
                  className="relative p-4 rounded-lg shadow-md flex flex-col items-center justify-center cursor-pointer transition-transform transform hover:scale-105"
                  style={{ backgroundColor: color.hex }}
                  onClick={() => openModal(color)}
                >
                  <div className="absolute top-2 right-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      onClick={(e) => {
                        e.stopPropagation(); // Prevent opening modal when deleting
                        removeColor(color.id);
                      }}
                      className="text-white hover:text-red-400 bg-black bg-opacity-20 hover:bg-opacity-40 rounded-full p-1"
                    >
                      <Trash size={18} />
                    </Button>
                  </div>
                  <div className="text-center mt-8">
                    <p className="font-semibold text-lg mb-1" style={{ color: tokens.colors.white }}>{color.hex}</p>
                    <p className="text-sm" style={{ color: tokens.colors.white }}>{color.rgb}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>

        <Modal isOpen={isModalOpen} onClose={closeModal} title="Color Details">
          {selectedColor && (
            <div className="p-4">
              <div
                className="w-full h-32 rounded-lg mb-4 border border-gray-200 dark:border-gray-700"
                style={{ backgroundColor: selectedColor.hex }}
              ></div>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-700 dark:text-gray-300">HEX:</span>
                  <Badge className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-3 py-1 rounded-md flex items-center">
                    {selectedColor.hex}
                    <Button variant="ghost" size="icon" onClick={() => copyToClipboard(selectedColor.hex)} className="ml-2 h-6 w-6 text-gray-600 dark:text-gray-400 hover:bg-gray-300 dark:hover:bg-gray-600">
                      <Copy size={16} />
                    </Button>
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-medium text-gray-700 dark:text-gray-300">RGB:</span>
                  <Badge className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-3 py-1 rounded-md flex items-center">
                    {selectedColor.rgb}
                    <Button variant="ghost" size="icon" onClick={() => copyToClipboard(selectedColor.rgb)} className="ml-2 h-6 w-6 text-gray-600 dark:text-gray-400 hover:bg-gray-300 dark:hover:bg-gray-600">
                      <Copy size={16} />
                    </Button>
                  </Badge>
                </div>
              </div>
              <Button onClick={closeModal} className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-md">
                Close
              </Button>
            </div>
          )}
        </Modal>
      </div>
    </div>
  );
}