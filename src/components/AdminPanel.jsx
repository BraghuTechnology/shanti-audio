import { useState } from "react";
import { ArrowLeft, CalendarDays, MapPin, ImageIcon, Trash2, Pencil, Plus, X, Save } from "lucide-react";

// Module-level counter — initialized once when the file loads, never flagged by ESLint
let nextEventId = Date.now();

const AdminPanel = () => {
  const [events, setEvents] = useState(() => {
    const saved = localStorage.getItem("shanti_events");
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error("Error parsing saved events", e);
      }
    }
    return [
      {
        id: 1,
        date: "19",
        day: "Friday",
        month: "February",
        location: "Bharati Vidyapeeth, Pune",
        image: "https://images.unsplash.com/photo-1590608897129-a99669f2c68e?w=800&q=80",
      },
    ];
  });

  const [form, setForm] = useState({ id: null, date: "", day: "", month: "", location: "", image: "" });
  const [isEditing, setIsEditing] = useState(false);

  const saveEvents = (updated) => {
    setEvents(updated);
    try {
      localStorage.setItem("shanti_events", JSON.stringify(updated));
      window.dispatchEvent(new Event("shanti_events_updated"));
    } catch (e) {
      alert("Storage limit exceeded! Please use a smaller image file or an image URL.");
      console.error(e);
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement("canvas");
          const MAX_WIDTH = 800;
          const MAX_HEIGHT = 600;
          let width = img.width;
          let height = img.height;

          if (width > height) {
            if (width > MAX_WIDTH) {
              height *= MAX_WIDTH / width;
              width = MAX_WIDTH;
            }
          } else {
            if (height > MAX_HEIGHT) {
              width *= MAX_HEIGHT / height;
              height = MAX_HEIGHT;
            }
          }

          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, width, height);

          const compressedDataUrl = canvas.toDataURL("image/jpeg", 0.7);
          setForm((prev) => ({ ...prev, image: compressedDataUrl }));
        };
        img.src = event.target.result;
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isEditing) {
      const existingEvent = events.find((ev) => ev.id === form.id);
      const updatedForm = {
        ...form,
        image: form.image || (existingEvent ? existingEvent.image : ""),
      };
      const updated = events.map((ev) => (ev.id === form.id ? updatedForm : ev));
      saveEvents(updated);
    } else {
      const newId = nextEventId++; // ← safe, no ESLint error
      const newEvent = { ...form, id: newId };
      saveEvents([...events, newEvent]);
    }
    resetForm();
  };

  const resetForm = () => {
    setForm({ id: null, date: "", day: "", month: "", location: "", image: "" });
    setIsEditing(false);
  };

  const handleEdit = (event) => {
    setForm(event);
    setIsEditing(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDelete = (id) => {
    if (!window.confirm("Are you sure you want to delete this event?")) return;
    const updated = events.filter((ev) => ev.id !== id);
    saveEvents(updated);
  };

  return (
    <div className="min-h-screen text-white p-4 sm:p-6 lg:p-8 relative" style={{ backgroundColor: '#050505' }}>
      {/* Ambient glow */}
      <div
        className="fixed top-0 right-0 pointer-events-none"
        style={{
          width: '500px',
          height: '500px',
          background: 'radial-gradient(circle, rgba(215,18,32,0.06) 0%, transparent 70%)',
          filter: 'blur(80px)',
        }}
      />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <div
          className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8 pb-6"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}
        >
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight" style={{ color: '#FFF', fontFamily: 'Montserrat, sans-serif' }}>
              Event Management
            </h1>
            <p className="text-xs sm:text-sm mt-1" style={{ color: 'rgba(255,255,255,0.35)', fontFamily: 'Inter, sans-serif' }}>
              Add, edit, or remove upcoming events from the carousel
            </p>
          </div>
          <button
            onClick={() => window.location.href = "/"}
            className="flex items-center gap-2 self-start sm:self-auto rounded-xl px-5 py-2.5 text-sm font-medium transition-all duration-300"
            style={{
              backgroundColor: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.1)',
              color: 'rgba(255,255,255,0.7)',
            }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(215,18,32,0.4)'; e.currentTarget.style.color = '#FFF'; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = 'rgba(255,255,255,0.7)'; }}
          >
            <ArrowLeft size={16} />
            Back to Home
          </button>
        </div>

        {/* Form Card */}
        <div
          className="rounded-2xl p-5 sm:p-8 mb-8 sm:mb-10"
          style={{
            backgroundColor: 'rgba(255,255,255,0.02)',
            border: '1px solid rgba(255,255,255,0.06)',
            backdropFilter: 'blur(12px)',
          }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: 'rgba(215,18,32,0.12)', border: '1px solid rgba(215,18,32,0.25)' }}
            >
              {isEditing ? <Pencil size={14} color="#D71220" /> : <Plus size={14} color="#D71220" />}
            </div>
            <h2 className="text-base sm:text-lg font-semibold" style={{ color: '#FFF', fontFamily: 'Montserrat, sans-serif' }}>
              {isEditing ? "Edit Event" : "Add New Event"}
            </h2>
            {isEditing && (
              <button
                onClick={resetForm}
                className="ml-auto flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg transition-colors duration-200"
                style={{ color: 'rgba(255,255,255,0.4)', backgroundColor: 'rgba(255,255,255,0.04)' }}
                onMouseEnter={(e) => { e.currentTarget.style.color = '#FFF'; e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.08)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.color = 'rgba(255,255,255,0.4)'; e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.04)'; }}
              >
                <X size={12} />
                Cancel
              </button>
            )}
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
            <div>
              <label className="flex items-center gap-1.5 text-xs sm:text-sm font-medium mb-2" style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'Inter, sans-serif' }}>
                <CalendarDays size={13} color="rgba(255,255,255,0.3)" />
                Date <span style={{ color: '#D71220' }}>*</span>
              </label>
              <input
                type="text"
                required
                placeholder="e.g. 19"
                value={form.date}
                onChange={(e) => setForm({ ...form, date: e.target.value })}
                className="w-full rounded-xl px-4 py-3 text-sm outline-none transition-all duration-300"
                style={{
                  backgroundColor: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  color: '#FFF',
                  fontFamily: 'Inter, sans-serif',
                }}
                onFocus={(e) => { e.currentTarget.style.borderColor = 'rgba(215,18,32,0.4)'; e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)'; }}
                onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.03)'; }}
              />
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-xs sm:text-sm font-medium mb-2" style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'Inter, sans-serif' }}>
                <CalendarDays size={13} color="rgba(255,255,255,0.3)" />
                Day <span style={{ color: '#D71220' }}>*</span>
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Friday"
                value={form.day}
                onChange={(e) => setForm({ ...form, day: e.target.value })}
                className="w-full rounded-xl px-4 py-3 text-sm outline-none transition-all duration-300"
                style={{
                  backgroundColor: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  color: '#FFF',
                  fontFamily: 'Inter, sans-serif',
                }}
                onFocus={(e) => { e.currentTarget.style.borderColor = 'rgba(215,18,32,0.4)'; e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)'; }}
                onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.03)'; }}
              />
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-xs sm:text-sm font-medium mb-2" style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'Inter, sans-serif' }}>
                <CalendarDays size={13} color="rgba(255,255,255,0.3)" />
                Month <span style={{ color: '#D71220' }}>*</span>
              </label>
              <input
                type="text"
                required
                placeholder="e.g. February"
                value={form.month}
                onChange={(e) => setForm({ ...form, month: e.target.value })}
                className="w-full rounded-xl px-4 py-3 text-sm outline-none transition-all duration-300"
                style={{
                  backgroundColor: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  color: '#FFF',
                  fontFamily: 'Inter, sans-serif',
                }}
                onFocus={(e) => { e.currentTarget.style.borderColor = 'rgba(215,18,32,0.4)'; e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)'; }}
                onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.03)'; }}
              />
            </div>

            <div>
              <label className="flex items-center gap-1.5 text-xs sm:text-sm font-medium mb-2" style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'Inter, sans-serif' }}>
                <MapPin size={13} color="rgba(255,255,255,0.3)" />
                Location <span style={{ color: '#D71220' }}>*</span>
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Bharati Vidyapeeth, Pune"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                className="w-full rounded-xl px-4 py-3 text-sm outline-none transition-all duration-300"
                style={{
                  backgroundColor: 'rgba(255,255,255,0.03)',
                  border: '1px solid rgba(255,255,255,0.08)',
                  color: '#FFF',
                  fontFamily: 'Inter, sans-serif',
                }}
                onFocus={(e) => { e.currentTarget.style.borderColor = 'rgba(215,18,32,0.4)'; e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)'; }}
                onBlur={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.03)'; }}
              />
            </div>

            <div className="sm:col-span-2">
              <label className="flex items-center gap-1.5 text-xs sm:text-sm font-medium mb-2" style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'Inter, sans-serif' }}>
                <ImageIcon size={13} color="rgba(255,255,255,0.3)" />
                Event Image
              </label>
              <div className="relative">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="w-full rounded-xl px-4 py-3 text-sm outline-none transition-all duration-300 file:mr-4 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-semibold file:bg-red-600/90 file:text-white hover:file:bg-red-700 cursor-pointer"
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    color: 'rgba(255,255,255,0.5)',
                    fontFamily: 'Inter, sans-serif',
                  }}
                  {...(!isEditing && !form.image ? { required: true } : {})}
                />
              </div>
              {form.image && (
                <div className="mt-4 flex items-center gap-4 p-3 rounded-xl" style={{ backgroundColor: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}>
                  <img src={form.image} alt="Preview" className="w-20 h-14 object-cover rounded-lg" style={{ border: '1px solid rgba(255,255,255,0.08)' }} />
                  <div>
                    <p className="text-xs font-medium" style={{ color: 'rgba(255,255,255,0.6)', fontFamily: 'Inter, sans-serif' }}>Image Preview</p>
                    <p className="text-[11px] mt-0.5" style={{ color: 'rgba(255,255,255,0.3)', fontFamily: 'Inter, sans-serif' }}>Will be compressed before saving</p>
                  </div>
                </div>
              )}
            </div>

            <div className="sm:col-span-2 flex flex-col sm:flex-row gap-3 pt-2">
              <button
                type="submit"
                className="flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold transition-all duration-300"
                style={{
                  backgroundColor: '#D71220',
                  color: '#FFF',
                  fontFamily: 'Montserrat, sans-serif',
                  letterSpacing: '0.04em',
                  border: 'none',
                  cursor: 'pointer',
                  boxShadow: '0 4px 24px rgba(215,18,32,0.2)',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = '#A70914'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = '#D71220'; }}
              >
                <Save size={16} />
                {isEditing ? "Save Changes" : "Add Event"}
              </button>
              {isEditing && (
                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-xl px-6 py-3 text-sm font-medium transition-all duration-300"
                  style={{
                    backgroundColor: 'rgba(255,255,255,0.04)',
                    color: 'rgba(255,255,255,0.6)',
                    border: '1px solid rgba(255,255,255,0.08)',
                    fontFamily: 'Inter, sans-serif',
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.08)'; e.currentTarget.style.color = '#FFF'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.04)'; e.currentTarget.style.color = 'rgba(255,255,255,0.6)'; }}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Events List */}
        <div>
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-base sm:text-lg font-semibold" style={{ color: '#FFF', fontFamily: 'Montserrat, sans-serif' }}>
              Existing Events
            </h2>
            <span
              className="text-xs sm:text-sm px-3 py-1 rounded-full"
              style={{ backgroundColor: 'rgba(215,18,32,0.1)', border: '1px solid rgba(215,18,32,0.2)', color: '#D71220', fontFamily: 'Inter, sans-serif' }}
            >
              {events.length} total
            </span>
          </div>

          <div className="space-y-3">
            {events.map((ev) => (
              <div
                key={ev.id}
                className="group flex flex-col sm:flex-row sm:items-center gap-4 p-4 sm:p-5 rounded-xl transition-all duration-300"
                style={{
                  backgroundColor: 'rgba(255,255,255,0.02)',
                  border: '1px solid rgba(255,255,255,0.06)',
                }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.04)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.02)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.06)'; }}
              >
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  <div
                    className="w-16 h-12 sm:w-20 sm:h-14 rounded-lg flex-shrink-0 overflow-hidden"
                    style={{ border: '1px solid rgba(255,255,255,0.08)', backgroundColor: 'rgba(255,255,255,0.03)' }}
                  >
                    <img src={ev.image} alt="" className="w-full h-full object-cover" />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="text-sm sm:text-base font-bold" style={{ color: '#D71220', fontFamily: 'Montserrat, sans-serif' }}>
                        {ev.date}
                      </span>
                      <span className="text-sm sm:text-base font-medium" style={{ color: '#FFF', fontFamily: 'Inter, sans-serif' }}>
                        {ev.month}
                      </span>
                      <span className="text-xs sm:text-sm" style={{ color: 'rgba(255,255,255,0.35)', fontFamily: 'Inter, sans-serif' }}>
                        ({ev.day})
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm mt-0.5 truncate" style={{ color: 'rgba(255,255,255,0.5)', fontFamily: 'Inter, sans-serif' }}>
                      {ev.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 self-end sm:self-auto">
                  <button
                    onClick={() => handleEdit(ev)}
                    className="flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs sm:text-sm font-medium transition-all duration-200"
                    style={{
                      backgroundColor: 'rgba(59,130,246,0.08)',
                      border: '1px solid rgba(59,130,246,0.15)',
                      color: '#60A5FA',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'rgba(59,130,246,0.15)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'rgba(59,130,246,0.08)'; }}
                  >
                    <Pencil size={13} />
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(ev.id)}
                    className="flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs sm:text-sm font-medium transition-all duration-200"
                    style={{
                      backgroundColor: 'rgba(215,18,32,0.08)',
                      border: '1px solid rgba(215,18,32,0.15)',
                      color: '#F87171',
                    }}
                    onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'rgba(215,18,32,0.15)'; }}
                    onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'rgba(215,18,32,0.08)'; }}
                  >
                    <Trash2 size={13} />
                    Delete
                  </button>
                </div>
              </div>
            ))}

            {events.length === 0 && (
              <div
                className="text-center py-12 sm:py-16 rounded-xl"
                style={{ backgroundColor: 'rgba(255,255,255,0.02)', border: '1px dashed rgba(255,255,255,0.08)' }}
              >
                <CalendarDays size={32} color="rgba(255,255,255,0.1)" className="mx-auto mb-3" />
                <p className="text-sm" style={{ color: 'rgba(255,255,255,0.3)', fontFamily: 'Inter, sans-serif' }}>
                  No events yet. Add your first event above.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;