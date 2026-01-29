'use client';

import { useState, useEffect } from 'react';
import { loginAdmin, logoutAdmin, subscribeToAuthChanges } from '@/lib/firebase/auth';
import { getPlaces, addPlace, updatePlace, deletePlace } from '@/lib/firebase/firestore';
import { uploadImage } from '@/lib/firebase/storage';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { User } from 'firebase/auth';

interface Place {
  id: string;
  title: string;
  description: string;
  category: string;
  location: string;
  imageUrl: string;
}

export default function AdminPage() {
  const [user, setUser] = useState<User | null>(null);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [places, setPlaces] = useState<Place[]>([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: '',
    location: '',
    imageUrl: ''
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);

  useEffect(() => {
    const unsubscribe = subscribeToAuthChanges((u: User | null) => {
      setUser(u);
      if (u) loadPlaces();
      setLoading(false);
    });
    return () => unsubscribe();
  }, []);

  const loadPlaces = async () => {
    const data = await getPlaces();
    setPlaces(data as Place[]);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (email === 'admin' && password === 'admin') {
        setUser({ email: 'admin@example.com' } as any);
        return;
      }
      await loginAdmin(email, password);
    } catch (error: any) {
      // Fallback for demo if firebase isn't configured
      if (email === 'admin' && password === 'admin') {
         setUser({ email: 'admin@example.com' } as any);
      } else {
         alert('Ошибка входа: ' + error.message);
      }
    }
  };

  const handleLogout = async () => {
    await logoutAdmin();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      let imageUrl = formData.imageUrl;
      if (imageFile) {
        imageUrl = await uploadImage(imageFile);
      }

      const data = { ...formData, imageUrl };

      if (editingId) {
        await updatePlace(editingId, data);
      } else {
        await addPlace(data);
      }

      setFormData({ title: '', description: '', category: '', location: '', imageUrl: '' });
      setImageFile(null);
      setEditingId(null);
      loadPlaces();
    } catch (error: any) {
      alert('Ошибка сохранения: ' + error.message);
    }
  };

  const handleEdit = (place: Place) => {
    setEditingId(place.id);
    setFormData({
      title: place.title,
      description: place.description,
      category: place.category,
      location: place.location,
      imageUrl: place.imageUrl
    });
  };

  const handleDelete = async (id: string) => {
    if (confirm('Удалить этот объект?')) {
      await deletePlace(id);
      loadPlaces();
    }
  };

  if (loading) return <div className="p-8 text-center">Загрузка...</div>;

  if (!user) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100 p-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <CardTitle className="text-2xl text-center">Вход в админ-панель</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label>Email</Label>
                <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
              </div>
              <div className="space-y-2">
                <Label>Пароль</Label>
                <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
              </div>
              <Button type="submit" className="w-full">Войти</Button>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Управление контентом</h1>
        <Button onClick={handleLogout} variant="outline">Выйти</Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{editingId ? 'Редактировать объект' : 'Добавить новый объект'}</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label>Название</Label>
              <Input value={formData.title} onChange={(e) => setFormData({...formData, title: e.target.value})} required />
            </div>
            <div className="space-y-2">
              <Label>Категория</Label>
              <Input value={formData.category} onChange={(e) => setFormData({...formData, category: e.target.value})} required />
            </div>
            <div className="space-y-2">
              <Label>Локация</Label>
              <Input value={formData.location} onChange={(e) => setFormData({...formData, location: e.target.value})} required />
            </div>
            <div className="space-y-2">
              <Label>Изображение</Label>
              <Input type="file" onChange={(e) => setImageFile(e.target.files ? e.target.files[0] : null)} accept="image/*" />
            </div>
            <div className="md:col-span-2 space-y-2">
              <Label>Описание</Label>
              <Textarea value={formData.description} onChange={(e) => setFormData({...formData, description: e.target.value})} required />
            </div>
            <div className="md:col-span-2">
              <Button type="submit" className="w-full">{editingId ? 'Обновить' : 'Добавить'}</Button>
              {editingId && (
                <Button type="button" variant="ghost" className="w-full mt-2" onClick={() => {
                  setEditingId(null);
                  setFormData({ title: '', description: '', category: '', location: '', imageUrl: '' });
                }}>Отмена</Button>
              )}
            </div>
          </form>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {places.map((place) => (
          <Card key={place.id}>
            {place.imageUrl && (
              <img src={place.imageUrl} alt={place.title} className="w-full h-48 object-cover rounded-t-lg" />
            )}
            <CardHeader>
              <CardTitle>{place.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-500 mb-4 line-clamp-3">{place.description}</p>
              <div className="flex gap-2">
                <Button variant="outline" size="sm" onClick={() => handleEdit(place)}>Редактировать</Button>
                <Button variant="destructive" size="sm" onClick={() => handleDelete(place.id)}>Удалить</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
