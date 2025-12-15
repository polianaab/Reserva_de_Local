import React, { useEffect, useState } from 'react';
import { getAllVenues, createVenue, updateVenue, deleteVenue } from '../../services/venueService';
import { uploadVenueImage } from '../../services/uploadService';
import { getImageUrl, validateImageFile } from '../../utils/imageHelpers';
import VenueDetailModal from '../../components/VenueDetailModal';

export default function Spaces(){
  const [spaces, setSpaces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [selectedVenue, setSelectedVenue] = useState(null);
  const [form, setForm] = useState({
    id:'', 
    name:'', 
    location: '',
    capacity:6, 
    description:'', 
    isHighlight: false,
    mainImage:'',
    imageFile: null
  });

  useEffect(() => {
    loadSpaces();
  }, []);

  async function loadSpaces() {
    try {
      setLoading(true);
      const data = await getAllVenues();
      setSpaces(data);
    } catch (error) {
      console.error('Erro ao carregar espaços:', error);
      alert('Erro ao carregar espaços. Tente novamente.');
    } finally {
      setLoading(false);
    }
  }

  async function handleSave(){
    if (!form.name || !form.capacity || !form.location) {
      alert('Preencha nome, localização e capacidade');
      return;
    }

    try {
      let imageUrl = form.mainImage;

      // Se há um novo arquivo, fazer upload
      if (form.imageFile) {
        setUploading(true);
        const uploadResult = await uploadVenueImage(form.imageFile);
        imageUrl = uploadResult.imageUrl;
        setUploading(false);
      }

      const venueData = {
        name: form.name,
        location: form.location,
        capacity: form.capacity,
        description: form.description || '',
        isHighlight: form.isHighlight || false,
        images: imageUrl ? [imageUrl] : [],
        mainImage: imageUrl || null
      };

      if(form.id){
        await updateVenue(form.id, venueData);
        alert('✅ Espaço atualizado com sucesso!');
      } else {
        await createVenue(venueData);
        alert('✅ Espaço criado com sucesso!');
      }

      await loadSpaces();
      setForm({ id:'', name:'', location:'', capacity:6, description:'', isHighlight: false, mainImage:'', imageFile: null });
    } catch (error) {
      console.error('Erro ao salvar espaço:', error);
      alert('❌ Erro ao salvar espaço. Tente novamente.');
      setUploading(false);
    }
  }

  function handleEdit(s){ 
    setForm({
      id: s.id,
      name: s.name,
      location: s.location || '',
      capacity: s.capacity,
      description: s.description || '',
      isHighlight: s.isHighlight || false,
      mainImage: s.mainImage || '',
      imageFile: null
    }); 
  }

  async function handleDelete(id){
    if(!confirm('Excluir espaço?')) return;
    
    try {
      await deleteVenue(id);
      await loadSpaces();
      alert('✅ Espaço excluído com sucesso!');
    } catch (error) {
      console.error('Erro ao excluir espaço:', error);
      alert('❌ Erro ao excluir espaço. Tente novamente.');
    }
  }

  function handleImageChange(e){
    const file = e.target.files[0];
    if(!file) return;

    // Validar arquivo
    const validation = validateImageFile(file);
    if (!validation.valid) {
      alert(validation.error);
      e.target.value = ''; // Limpar input
      return;
    }

    // Criar preview local
    const reader = new FileReader();
    reader.onload = ev => {
      setForm({ ...form, imageFile: file, mainImage: ev.target.result });
    };
    reader.readAsDataURL(file);
  }

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-4 border-cajuhubOrange border-t-transparent mb-4"></div>
        <div className="text-gray-600">Carregando espaços...</div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto">
      
      {/* TITULO */}
      <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-cajuhubBrown flex items-center gap-3">
        <svg className="w-8 h-8 text-cajuhubOrange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
        {form.id ? 'Editar Espaço' : 'Adicionar Novo Espaço'}
      </h2>

      {/* FORM */}
      <div className="mb-8 p-6 bg-white rounded-xl shadow-lg">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Nome da Sala *</label>
            <input 
              value={form.name}
              onChange={e=>setForm({...form, name:e.target.value})}
              className="p-2.5 border-2 border-gray-300 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-cajuhubOrange focus:border-transparent"
              placeholder="Ex: Sala de Reunião A"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Localização *</label>
            <input 
              value={form.location}
              onChange={e=>setForm({...form, location:e.target.value})}
              className="p-2.5 border-2 border-gray-300 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-cajuhubOrange focus:border-transparent"
              placeholder="Ex: 2º Andar, Ala Norte"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Capacidade *</label>
            <input 
              type="number"
              value={form.capacity}
              onChange={e=>setForm({...form, capacity:+e.target.value})}
              className="p-2.5 border-2 border-gray-300 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-cajuhubOrange focus:border-transparent"
              placeholder="Ex: 10"
              min="1"
            />
          </div>

          <div className="sm:col-span-2">
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Descrição</label>
            <textarea
              value={form.description}
              onChange={e=>setForm({...form, description:e.target.value})}
              className="p-2.5 border-2 border-gray-300 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-cajuhubOrange focus:border-transparent"
              placeholder="Descrição do espaço, recursos disponíveis, etc."
              rows="3"
            ></textarea>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Imagem</label>
            <input 
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="p-2.5 border-2 border-gray-300 rounded-lg w-full bg-gray-50 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:bg-cajuhubOrange file:text-white file:cursor-pointer hover:file:bg-cajuhubOrangeDark"
            />
          </div>

          <div className="flex items-center">
            <label className="flex items-center cursor-pointer">
              <input 
                type="checkbox"
                checked={form.isHighlight}
                onChange={e=>setForm({...form, isHighlight:e.target.checked})}
                className="w-5 h-5 text-cajuhubOrange border-2 border-gray-300 rounded focus:ring-2 focus:ring-cajuhubOrange"
              />
              <span className="ml-2 text-sm font-semibold text-gray-700">Destacar este espaço</span>
            </label>
          </div>
        </div>

        {/* Preview da imagem */}
        {form.mainImage && (
          <div className="mt-4">
            <label className="block text-sm font-semibold text-gray-700 mb-2">Preview:</label>
            <img 
              src={getImageUrl(form.mainImage)}
              alt="preview"
              className="w-48 h-32 object-cover rounded-lg border-2 border-gray-200 shadow-sm"
            />
          </div>
        )}

        <div className="mt-6 flex gap-3">
          <button 
            onClick={handleSave}
            disabled={uploading || loading}
            className={`px-6 py-2.5 bg-cajuhubOrange text-white rounded-lg font-semibold shadow-md flex items-center gap-2 ${
              uploading || loading 
                ? 'opacity-50 cursor-not-allowed' 
                : 'hover:bg-cajuhubOrangeDark hover:shadow-lg transform hover:-translate-y-0.5 transition-all'
            }`}
          >
            {uploading ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                Enviando imagem...
              </>
            ) : (
              <>{form.id ? 'Atualizar Espaço' : 'Criar Espaço'}</>
            )}
          </button>
          
          {form.id && (
            <button 
              onClick={() => setForm({ id:'', name:'', location:'', capacity:6, description:'', isHighlight: false, mainImage:'', imageFile: null })}
              className="px-6 py-2.5 border-2 border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-all"
            >
              Cancelar Edição
            </button>
          )}
        </div>
      </div>

      {/* LISTA DE ESPAÇOS */}
      <h3 className="text-xl font-bold text-cajuhubBrown mb-4">Espaços Cadastrados ({spaces.length})</h3>
      
      {spaces.length === 0 ? (
        <div className="p-8 bg-yellow-50 border-l-4 border-yellow-400 rounded-lg text-gray-700">
          <div className="flex items-center gap-3">
            <svg className="w-6 h-6 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="font-medium">Nenhum espaço cadastrado ainda.</span>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {spaces.map(s => (
            <div key={s.id} className="bg-white rounded-xl shadow-md hover:shadow-xl p-5 transition-all transform hover:-translate-y-1">

              {/* IMAGEM */}
              {s.mainImage ? (
                <div className="relative cursor-pointer" onClick={() => setSelectedVenue(s)}>
                  <img 
                    src={getImageUrl(s.mainImage)}
                    alt={s.name}
                    className="w-full h-40 object-cover rounded-lg mb-4 hover:opacity-90 transition-opacity"
                  />
                  {s.isHighlight && (
                    <div className="absolute top-2 right-2 bg-cajuhubOrange text-white px-2 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
                      ⭐ Destaque
                    </div>
                  )}
                </div>
              ) : (
                <div className="w-full h-40 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg flex flex-col items-center justify-center text-gray-400 mb-4">
                  <svg className="w-12 h-12 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                  <span className="text-sm">Sem imagem</span>
                  {s.isHighlight && (
                    <div className="mt-2 bg-cajuhubOrange text-white px-2 py-1 rounded-full text-xs font-semibold">
                      ⭐ Destaque
                    </div>
                  )}
                </div>
              )}

              <div className="font-bold text-lg text-cajuhubBrown mb-1">{s.name}</div>
              <div className="text-sm text-gray-600 mb-2">
                📍 {s.location}
              </div>
              <div className="text-sm text-gray-600 mb-3 line-clamp-2">{s.description || 'Sem descrição'}</div>
              
              <div className="flex items-center gap-2 text-sm mb-4 text-gray-700">
                <svg className="w-5 h-5 text-cajuhubOrange" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
                <span className="font-semibold">Até {s.capacity} pessoas</span>
              </div>

              <div className="flex gap-2">
                <button 
                  onClick={()=>handleEdit(s)}
                  className="flex-1 px-4 py-2 border-2 border-cajuhubOrange text-cajuhubOrange rounded-lg text-sm font-medium hover:bg-cajuhubOrange hover:text-white transition-all"
                >
                  Editar
                </button>

                <button 
                  onClick={()=>handleDelete(s.id)}
                  className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg text-sm font-medium hover:bg-red-700 transition-all shadow-sm hover:shadow-md"
                >
                  Excluir
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {selectedVenue && (
        <VenueDetailModal
          venue={selectedVenue}
          onClose={() => setSelectedVenue(null)}
        />
      )}

    </div>
  );
}
