import React, { useEffect, useState } from 'react';
import config from '../constants';

const DashboardPage = ({ user, recipes, onLogout, onLoadRecipes, onCreateRecipe, onDeleteRecipe }) => {
  const [newRecipe, setNewRecipe] = useState({ title: '', description: '', prepTime: 0 });
  const [photoFile, setPhotoFile] = useState(null);

  useEffect(() => {
    onLoadRecipes();
  }, [onLoadRecipes]);

  const handleCreateRecipe = async (e) => {
    e.preventDefault();
    const recipeData = { 
      ...newRecipe, 
      prepTime: Number(newRecipe.prepTime) 
    };
    if (photoFile) {
      recipeData.photo = photoFile;
    }
    await onCreateRecipe(recipeData);
    setNewRecipe({ title: '', description: '', prepTime: 0 });
    setPhotoFile(null);
    e.target.reset();
  };

  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-900">FoodApp Dashboard</h1>
          <div className="flex items-center space-x-4">
            <span className="text-gray-600">Welcome, {user.name}!</span>
            <button 
              onClick={onLogout}
              className="px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
            >
              Logout
            </button>
          </div>
        </div>
      </header>
      
      <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-xl font-semibold mb-4 text-gray-800">Add a New Recipe</h2>
              <form onSubmit={handleCreateRecipe} className="space-y-4">
                <input
                  type="text"
                  placeholder="Recipe Title"
                  value={newRecipe.title}
                  onChange={(e) => setNewRecipe({...newRecipe, title: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  required
                />
                <textarea
                  placeholder="Description"
                  value={newRecipe.description}
                  onChange={(e) => setNewRecipe({...newRecipe, description: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  rows="4"
                />
                <input
                  type="number"
                  placeholder="Prep Time (minutes)"
                  value={newRecipe.prepTime}
                  onChange={(e) => setNewRecipe({...newRecipe, prepTime: e.target.value})}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                  min="0"
                />
                 <div>
                  <label className="block text-sm font-medium text-gray-700">Photo</label>
                  <input
                    type="file"
                    onChange={(e) => setPhotoFile(e.target.files[0])}
                    className="mt-1 block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
                  />
                </div>
                <button type="submit" className="w-full bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition duration-150 ease-in-out">
                  Add Recipe
                </button>
              </form>
            </div>
          </div>

          <div className="lg:col-span-2">
            <div className="bg-white p-6 rounded-lg shadow">
              <h2 className="text-xl font-semibold mb-4 text-gray-800">Published Recipes</h2>
              {recipes.length === 0 ? (
                <p className="text-gray-500">No recipes yet. Add one to get started!</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {recipes.map(recipe => (
                    <div key={recipe.id} className="border rounded-lg overflow-hidden shadow-sm relative">
                       {recipe.author && user && recipe.author.id === user.id && (
                        <button 
                          onClick={() => onDeleteRecipe(recipe.id)}
                          className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1.5 hover:bg-red-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
                          aria-label="Delete recipe"
                        >
                         <svg xmlns='http://www.w3.org/2000/svg' className='h-4 w-4' viewBox='0 0 20 20' fill='currentColor'><path fillRule='evenodd' d='M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm4 0a1 1 0 012 0v6a1 1 0 11-2 0V8z' clipRule='evenodd' /></svg>
                        </button>
                      )}
                      <img src={recipe.photo?.thumbnail.url || 'https://placehold.co/400x300'} alt={recipe.title} className="w-full h-40 object-cover" />
                      <div className="p-4">
                        <h3 className="font-semibold text-lg text-gray-900">{recipe.title}</h3>
                        <p className="text-gray-600 text-sm mt-1 truncate">{recipe.description}</p>
                        <div className="flex justify-between items-center mt-4 text-xs text-gray-500">
                           <span>{recipe.prepTime} mins</span>
                           <span>by {recipe.author?.name || 'Unknown'}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default DashboardPage;
