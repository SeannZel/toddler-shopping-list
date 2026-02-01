import React, { useState, useEffect } from 'react';
import { Trash2, Edit2, Printer, Mail, Plus, Check, X } from 'lucide-react';

// Emoji database with keyword matching
const emojiDatabase = [
  // Produce
  { keywords: ['apple', 'apples'], emoji: '🍎', category: 'Produce' },
  { keywords: ['banana', 'bananas'], emoji: '🍌', category: 'Produce' },
  { keywords: ['orange', 'oranges'], emoji: '🍊', category: 'Produce' },
  { keywords: ['grape', 'grapes'], emoji: '🍇', category: 'Produce' },
  { keywords: ['strawberry', 'strawberries'], emoji: '🍓', category: 'Produce' },
  { keywords: ['carrot', 'carrots'], emoji: '🥕', category: 'Produce' },
  { keywords: ['tomato', 'tomatoes'], emoji: '🍅', category: 'Produce' },
  { keywords: ['lettuce', 'salad'], emoji: '🥬', category: 'Produce' },
  { keywords: ['broccoli'], emoji: '🥦', category: 'Produce' },
  { keywords: ['potato', 'potatoes'], emoji: '🥔', category: 'Produce' },
  { keywords: ['onion', 'onions'], emoji: '🧅', category: 'Produce' },
  { keywords: ['mushroom', 'mushrooms'], emoji: '🍄', category: 'Produce' },
  { keywords: ['cucumber', 'cucumbers'], emoji: '🥒', category: 'Produce' },
  { keywords: ['pepper', 'peppers', 'bell pepper'], emoji: '🫑', category: 'Produce' },
  { keywords: ['avocado', 'avocados'], emoji: '🥑', category: 'Produce' },
  
  // Dairy
  { keywords: ['milk'], emoji: '🥛', category: 'Dairy' },
  { keywords: ['cheese'], emoji: '🧀', category: 'Dairy' },
  { keywords: ['butter'], emoji: '🧈', category: 'Dairy' },
  { keywords: ['yogurt'], emoji: '🥛', category: 'Dairy' },
  { keywords: ['egg', 'eggs'], emoji: '🥚', category: 'Dairy' },
  { keywords: ['cream'], emoji: '🥛', category: 'Dairy' },
  
  // Meat/Seafood
  { keywords: ['chicken'], emoji: '🍗', category: 'Meat/Seafood' },
  { keywords: ['beef', 'steak'], emoji: '🥩', category: 'Meat/Seafood' },
  { keywords: ['fish', 'salmon', 'tuna'], emoji: '🐟', category: 'Meat/Seafood' },
  { keywords: ['bacon'], emoji: '🥓', category: 'Meat/Seafood' },
  { keywords: ['shrimp'], emoji: '🦐', category: 'Meat/Seafood' },
  { keywords: ['turkey'], emoji: '🦃', category: 'Meat/Seafood' },
  { keywords: ['ham'], emoji: '🍖', category: 'Meat/Seafood' },
  
  // Bakery
  { keywords: ['bread', 'loaf'], emoji: '🍞', category: 'Bakery' },
  { keywords: ['bagel', 'bagels'], emoji: '🥯', category: 'Bakery' },
  { keywords: ['croissant', 'croissants'], emoji: '🥐', category: 'Bakery' },
  { keywords: ['cake'], emoji: '🎂', category: 'Bakery' },
  { keywords: ['cookie', 'cookies'], emoji: '🍪', category: 'Bakery' },
  { keywords: ['donut', 'donuts', 'doughnut'], emoji: '🍩', category: 'Bakery' },
  { keywords: ['muffin', 'muffins'], emoji: '🧁', category: 'Bakery' },
  
  // Frozen
  { keywords: ['ice cream', 'icecream'], emoji: '🍦', category: 'Frozen' },
  { keywords: ['popsicle', 'popsicles'], emoji: '🧊', category: 'Frozen' },
  { keywords: ['pizza'], emoji: '🍕', category: 'Frozen' },
  { keywords: ['fries', 'french fries'], emoji: '🍟', category: 'Frozen' },
  { keywords: ['frozen'], emoji: '❄️', category: 'Frozen' },
  
  // Pantry/Dry Goods
  { keywords: ['pasta', 'spaghetti', 'noodles'], emoji: '🍝', category: 'Pantry/Dry Goods' },
  { keywords: ['rice'], emoji: '🍚', category: 'Pantry/Dry Goods' },
  { keywords: ['cereal'], emoji: '🥣', category: 'Pantry/Dry Goods' },
  { keywords: ['peanut butter', 'peanuts'], emoji: '🥜', category: 'Pantry/Dry Goods' },
  { keywords: ['soup'], emoji: '🥫', category: 'Pantry/Dry Goods' },
  { keywords: ['beans'], emoji: '🫘', category: 'Pantry/Dry Goods' },
  { keywords: ['oatmeal', 'oats'], emoji: '🥣', category: 'Pantry/Dry Goods' },
  { keywords: ['flour'], emoji: '🌾', category: 'Pantry/Dry Goods' },
  { keywords: ['sugar'], emoji: '🍬', category: 'Pantry/Dry Goods' },
  { keywords: ['salt'], emoji: '🧂', category: 'Pantry/Dry Goods' },
  
  // Snacks
  { keywords: ['chips', 'potato chips'], emoji: '🥔', category: 'Snacks' },
  { keywords: ['popcorn'], emoji: '🍿', category: 'Snacks' },
  { keywords: ['crackers'], emoji: '🧂', category: 'Snacks' },
  { keywords: ['candy'], emoji: '🍬', category: 'Snacks' },
  { keywords: ['chocolate'], emoji: '🍫', category: 'Snacks' },
  { keywords: ['pretzel', 'pretzels'], emoji: '🥨', category: 'Snacks' },
  
  // Beverages
  { keywords: ['water'], emoji: '💧', category: 'Beverages' },
  { keywords: ['juice'], emoji: '🧃', category: 'Beverages' },
  { keywords: ['soda', 'pop'], emoji: '🥤', category: 'Beverages' },
  { keywords: ['coffee'], emoji: '☕', category: 'Beverages' },
  { keywords: ['tea'], emoji: '🍵', category: 'Beverages' },
  { keywords: ['beer'], emoji: '🍺', category: 'Beverages' },
  { keywords: ['wine'], emoji: '🍷', category: 'Beverages' },
];

const categories = [
  'Produce',
  'Dairy',
  'Meat/Seafood',
  'Bakery',
  'Frozen',
  'Pantry/Dry Goods',
  'Snacks',
  'Beverages',
  'Other'
];

// Common emojis for the emoji picker
const commonEmojis = [
  '🍎', '🍌', '🍊', '🍇', '🍓', '🥕', '🍅', '🥬', '🥦', '🥔',
  '🥛', '🧀', '🧈', '🥚', '🍗', '🥩', '🐟', '🥓', '🍞', '🥯',
  '🍕', '🍦', '🍝', '🍚', '🥣', '🥜', '🥫', '🍿', '🍬', '🍫',
  '💧', '🧃', '🥤', '☕', '🍵', '🛒'
];

function matchEmojiAndCategory(itemName) {
  const normalized = itemName.toLowerCase().trim();
  const tokens = normalized.split(' ');
  
  for (const mapping of emojiDatabase) {
    for (const keyword of mapping.keywords) {
      if (tokens.includes(keyword) || normalized.includes(keyword)) {
        return { emoji: mapping.emoji, category: mapping.category };
      }
    }
  }
  
  return { emoji: '🛒', category: 'Other' };
}

export default function App() {
  const [items, setItems] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(null);
  const [emailInput, setEmailInput] = useState('');
  const [showEmailForm, setShowEmailForm] = useState(false);
  const [emailStatus, setEmailStatus] = useState('');

  // Load items from sessionStorage on mount
  useEffect(() => {
    const saved = sessionStorage.getItem('shoppingList');
    if (saved) {
      setItems(JSON.parse(saved));
    }
  }, []);

  // Save items to sessionStorage whenever they change
  useEffect(() => {
    sessionStorage.setItem('shoppingList', JSON.stringify(items));
  }, [items]);

  const addItem = () => {
    if (!inputValue.trim()) return;
    if (items.length >= 20) {
      alert('Maximum 20 items allowed per list');
      return;
    }

    const match = matchEmojiAndCategory(inputValue);
    const newItem = {
      id: Date.now().toString(),
      name: inputValue.trim(),
      emoji: match.emoji,
      category: match.category,
      timestamp: Date.now()
    };

    setItems([...items, newItem]);
    setInputValue('');
  };

  const deleteItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setEditValue(item.name);
  };

  const saveEdit = (id) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, name: editValue.trim() } : item
    ));
    setEditingId(null);
    setEditValue('');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditValue('');
  };

  const updateEmoji = (id, emoji) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, emoji } : item
    ));
    setShowEmojiPicker(null);
  };

  const updateCategory = (id, category) => {
    setItems(items.map(item => 
      item.id === id ? { ...item, category } : item
    ));
  };

  const clearList = () => {
    if (window.confirm('Are you sure you want to clear the entire list?')) {
      setItems([]);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleEmailPDF = async () => {
    if (!emailInput.trim() || !emailInput.includes('@')) {
      setEmailStatus('Please enter a valid email address');
      return;
    }

    setEmailStatus('Sending...');
    
    // Simulate email sending (in real implementation, this would call a backend API)
    setTimeout(() => {
      setEmailStatus(`Shopping list sent to ${emailInput}!`);
      setTimeout(() => {
        setShowEmailForm(false);
        setEmailInput('');
        setEmailStatus('');
      }, 3000);
    }, 1000);
  };

  // Group items by category
  const groupedItems = items.reduce((acc, item) => {
    if (!acc[item.category]) {
      acc[item.category] = [];
    }
    acc[item.category].push(item);
    return acc;
  }, {});

  // Sort categories
  const sortedCategories = Object.keys(groupedItems).sort((a, b) => {
    const aIndex = categories.indexOf(a);
    const bIndex = categories.indexOf(b);
    return aIndex - bIndex;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
      {/* Print Styles */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          #printable, #printable * {
            visibility: visible;
          }
          #printable {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
            background: white;
            padding: 20px;
          }
          .no-print {
            display: none !important;
          }
        }
      `}</style>

      {/* Web Interface */}
      <div className="no-print max-w-4xl mx-auto p-4 md:p-8">
        <div className="bg-white rounded-3xl shadow-xl p-6 md:p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-bold text-purple-600 mb-2">
              🛒 Toddler Shopping List
            </h1>
            <p className="text-gray-600">Make grocery shopping fun for little helpers!</p>
          </div>

          {/* Input Section */}
          <div className="mb-8">
            <div className="flex gap-2">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && addItem()}
                placeholder="Enter grocery item..."
                className="flex-1 px-4 py-3 border-2 border-purple-200 rounded-xl focus:outline-none focus:border-purple-400 text-lg"
                maxLength={50}
              />
              <button
                onClick={addItem}
                disabled={items.length >= 20}
                className="bg-purple-500 hover:bg-purple-600 disabled:bg-gray-300 text-white px-6 py-3 rounded-xl font-semibold transition flex items-center gap-2"
              >
                <Plus size={20} />
                Add
              </button>
            </div>
            <div className="mt-2 text-sm text-gray-500 text-right">
              {items.length}/20 items
            </div>
          </div>

          {/* Items List */}
          {items.length > 0 && (
            <div className="mb-6">
              {sortedCategories.map(category => (
                <div key={category} className="mb-6">
                  <h3 className="text-lg font-bold text-purple-700 mb-3 pb-2 border-b-2 border-purple-200">
                    {category}
                  </h3>
                  <div className="space-y-2">
                    {groupedItems[category].map(item => (
                      <div key={item.id} className="flex items-center gap-3 p-3 bg-purple-50 rounded-lg hover:bg-purple-100 transition">
                        {/* Emoji Picker */}
                        <div className="relative">
                          <button
                            onClick={() => setShowEmojiPicker(showEmojiPicker === item.id ? null : item.id)}
                            className="text-4xl hover:scale-110 transition"
                          >
                            {item.emoji}
                          </button>
                          {showEmojiPicker === item.id && (
                            <div className="absolute z-10 bg-white border-2 border-purple-300 rounded-lg p-2 shadow-lg grid grid-cols-6 gap-1 left-0 top-12">
                              {commonEmojis.map(emoji => (
                                <button
                                  key={emoji}
                                  onClick={() => updateEmoji(item.id, emoji)}
                                  className="text-2xl hover:bg-purple-100 p-1 rounded"
                                >
                                  {emoji}
                                </button>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Item Name */}
                        {editingId === item.id ? (
                          <div className="flex-1 flex gap-2">
                            <input
                              type="text"
                              value={editValue}
                              onChange={(e) => setEditValue(e.target.value)}
                              onKeyPress={(e) => e.key === 'Enter' && saveEdit(item.id)}
                              className="flex-1 px-3 py-1 border-2 border-purple-300 rounded"
                              autoFocus
                            />
                            <button onClick={() => saveEdit(item.id)} className="text-green-600 hover:text-green-700">
                              <Check size={20} />
                            </button>
                            <button onClick={cancelEdit} className="text-red-600 hover:text-red-700">
                              <X size={20} />
                            </button>
                          </div>
                        ) : (
                          <span className="flex-1 text-lg font-medium">{item.name}</span>
                        )}

                        {/* Category Dropdown */}
                        <select
                          value={item.category}
                          onChange={(e) => updateCategory(item.id, e.target.value)}
                          className="px-2 py-1 border border-purple-300 rounded text-sm"
                        >
                          {categories.map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                          ))}
                        </select>

                        {/* Edit Button */}
                        {editingId !== item.id && (
                          <button
                            onClick={() => startEdit(item)}
                            className="text-blue-600 hover:text-blue-700 p-1"
                          >
                            <Edit2 size={18} />
                          </button>
                        )}

                        {/* Delete Button */}
                        <button
                          onClick={() => deleteItem(item.id)}
                          className="text-red-600 hover:text-red-700 p-1"
                        >
                          <Trash2 size={18} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Action Buttons */}
          {items.length > 0 && (
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={handlePrint}
                className="hidden md:flex bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-xl font-semibold transition items-center justify-center gap-2"
              >
                <Printer size={20} />
                Print List
              </button>
              
              <button
                onClick={() => setShowEmailForm(!showEmailForm)}
                className="md:hidden bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-xl font-semibold transition flex items-center justify-center gap-2"
              >
                <Mail size={20} />
                Email PDF
              </button>

              <button
                onClick={clearList}
                className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-xl font-semibold transition"
              >
                Clear List
              </button>
            </div>
          )}

          {/* Email Form (Mobile) */}
          {showEmailForm && (
            <div className="mt-6 p-4 bg-blue-50 rounded-xl">
              <h3 className="font-bold text-blue-900 mb-3">Email Shopping List</h3>
              <div className="flex gap-2">
                <input
                  type="email"
                  value={emailInput}
                  onChange={(e) => setEmailInput(e.target.value)}
                  placeholder="your@email.com"
                  className="flex-1 px-4 py-2 border-2 border-blue-300 rounded-lg focus:outline-none focus:border-blue-500"
                />
                <button
                  onClick={handleEmailPDF}
                  className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold"
                >
                  Send
                </button>
              </div>
              {emailStatus && (
                <p className="mt-2 text-sm text-blue-700">{emailStatus}</p>
              )}
            </div>
          )}

          {/* Empty State */}
          {items.length === 0 && (
            <div className="text-center py-12 text-gray-400">
              <p className="text-xl">Add your first grocery item to get started!</p>
            </div>
          )}
        </div>
      </div>

      {/* Printable Version */}
      <div id="printable" className="hidden print:block p-8">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-gray-800 mb-2">
            🛒 Shopping List
          </h1>
          <p className="text-xl text-gray-600">Let's find everything together!</p>
        </div>

        {sortedCategories.map(category => (
          <div key={category} className="mb-8">
            <h2 className="text-3xl font-bold text-gray-700 mb-4 pb-2 border-b-4 border-gray-300">
              {category}
            </h2>
            <div className="grid grid-cols-2 gap-4">
              {groupedItems[category].map(item => (
                <div key={item.id} className="flex items-center gap-4 p-3 border-2 border-gray-300 rounded-lg">
                  <div className="w-8 h-8 border-2 border-gray-400 rounded"></div>
                  <span className="text-6xl">{item.emoji}</span>
                  <span className="text-2xl font-semibold text-gray-800 flex-1">{item.name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}