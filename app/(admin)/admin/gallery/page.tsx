import { Upload, ImageIcon, Trash2, Edit3, Plus } from "lucide-react";

export default function AdminGallery() {
    const images = [
        { id: 1, title: "Bridal Masterpiece", category: "Bridal", url: "/gallery-bridal.png" },
        { id: 2, title: "Ethnic Collection", category: "Casual", url: "/gallery-casual.png" },
        { id: 3, title: "Aari Work Detail", category: "Embroidery", url: "/gallery-embroidery.png" },
    ];

    return (
        <div className="space-y-10">
            <div className="flex items-center justify-between">
                <div className="flex flex-col gap-2">
                    <h1 className="text-3xl font-serif font-bold text-[#1a1a1a]">Gallery Management</h1>
                    <p className="text-zinc-400 text-sm">Upload and manage images showcasing your best work.</p>
                </div>
                <button className="bg-[#1a1a1a] text-white px-8 py-3.5 rounded-full font-bold shadow-lg hover:bg-black transition-all flex items-center gap-2 active:scale-95">
                    <Plus className="w-5 h-5" />
                    Upload Image
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {/* Upload Placeholder */}
                <div className="border-2 border-dashed border-zinc-200 rounded-[40px] flex flex-col items-center justify-center p-10 group hover:border-primary/50 transition-colors cursor-pointer bg-zinc-50/50">
                    <div className="w-16 h-16 rounded-3xl bg-white shadow-sm flex items-center justify-center text-zinc-400 group-hover:text-primary transition-colors">
                        <Upload className="w-8 h-8" />
                    </div>
                    <p className="mt-4 text-xs font-bold uppercase tracking-widest text-zinc-400">Drag & Drop</p>
                </div>

                {images.map((img) => (
                    <div key={img.id} className="relative group bg-white rounded-[40px] border border-zinc-100 shadow-sm overflow-hidden aspect-square">
                        <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/80 to-transparent p-6 translate-y-4 group-hover:translate-y-0 transition-transform z-20">
                            <p className="text-white font-bold text-sm">{img.title}</p>
                            <p className="text-white/60 text-[10px] font-bold uppercase tracking-wider">{img.category}</p>
                        </div>

                        <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-20">
                            <button className="p-2.5 bg-white/90 rounded-xl text-zinc-800 hover:bg-white shadow-lg backdrop-blur-sm">
                                <Edit3 className="w-4 h-4" />
                            </button>
                            <button className="p-2.5 bg-white/90 rounded-xl text-red-500 hover:bg-white shadow-lg backdrop-blur-sm">
                                <Trash2 className="w-4 h-4" />
                            </button>
                        </div>

                        <div className="w-full h-full bg-zinc-100 flex items-center justify-center">
                            <ImageIcon className="w-12 h-12 text-zinc-200" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
