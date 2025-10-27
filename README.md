# Digital Bookshelf

Ini merupakan aplikasi manajemen bacaan pribadi untuk melacak progres membaca.

## Komponen Utama

1. **App** - Komponen utama yang mengelola state dan logika CRUD
2. **BookForm** - Komponen untuk input buku baru
3. **BookList** - Komponen untuk menampilkan daftar buku
4. **BookStats** - Komponen untuk menampilkan statistik membaca

## Penggunaan Props & State

### State (di App.tsx):

- `books: Book[]` - Array untuk menyimpan daftar buku
- State management functions: `addBook`, `deleteBook`, `toggleReadStatus`

### Props:

- `onAddBook: (title: string, author: string) => void` - Dikirim ke BookForm
- `books: Book[]` - Dikirim ke BookList dan BookStats
- `onDeleteBook: (id: string) => void` - Dikirim ke BookList
- `onToggleRead: (id: string) => void` - Dikirim ke BookList

## Fitur di aplikasi ini:

Tambah buku baru  
Hapus buku dari rak  
Tandai status baca/selesai  
Statistik progres membaca  
Penyimpanan lokal (localStorage)  
Animasi dan feedback visual  
Validasi form input  
Responsive design

## Teknologi yang digunakan

- React 18 dengan TypeScript
- CSS3 dengan custom properties dan grid layout
- Local Storage API
- Vite Build Tool
