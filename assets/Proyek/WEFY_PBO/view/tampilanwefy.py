import customtkinter as ctk
from datetime import datetime

class WefyView(ctk.CTk):
    def __init__(self, pengontrol):
        super().__init__()
        
        self.pengontrol = pengontrol
        
        self.title("WEFY - Weather for You")
        self.geometry("1400x900")
        self.minsize(1200, 700)
        
        self.warna = {
            'primary': "#1e40af", 'secondary': "#3b82f6", 'accent': "#60a5fa", 'surface': "#1e293b",
            'background': "#0f172a", 'text_primary': "#f8fafc", 'text_secondary': "#cbd5e1", 
            'text_muted': "#64748b", 'success': "#10b981", 'warning': "#f59e0b", 'error': "#ef4444"
        }
        
        self.configure(fg_color=self.warna['background'])
        
        self.ikon_cuaca = {
            'clear sky': '☀️', 'few clouds': '🌤️', 'scattered clouds': '⛅',
            'broken clouds': '☁️', 'overcast clouds': '☁️', 'shower rain': '🌦️',
            'rain': '🌧️', 'light rain': '🌦️', 'moderate rain': '🌧️',
            'heavy rain': '⛈️', 'thunderstorm': '⛈️', 'snow': '🌨️',
            'mist': '🌫️', 'fog': '🌫️', 'haze': '🌫️'
        }
        
        self.huruf = {
            'title': ("Segoe UI", 48, "bold"), 'subtitle': ("Segoe UI", 16),
            'heading': ("Segoe UI", 20, "bold"), 'body': ("Segoe UI", 14),
            'body_bold': ("Segoe UI", 14, "bold"), 'small': ("Segoe UI", 12),
            'tiny': ("Segoe UI", 10)
        }
        
        ctk.set_appearance_mode("dark")
        ctk.set_default_color_theme("blue")
        
        self.atur_tata_letak()
        self.buat_widget()
        self.mulai_pembaruan_waktu()

    def atur_tata_letak(self):
        self.grid_columnconfigure(0, weight=3)
        self.grid_columnconfigure(1, weight=2)
        self.grid_rowconfigure(0, weight=0)
        self.grid_rowconfigure(1, weight=1)
        self.grid_rowconfigure(2, weight=0)

    def buat_widget(self):
        self.buat_header()
        self.buat_konten_utama()
        self.buat_status_bar()

    def buat_header(self):
        frame_header = ctk.CTkFrame(
            self, 
            height=120, 
            corner_radius=0, 
            fg_color=self.warna['surface'], 
            border_width=0
        )
        frame_header.grid(
            row=0, 
            column=0, 
            columnspan=2, 
            sticky="ew", 
            padx=0, 
            pady=0
        )
        frame_header.grid_columnconfigure(0, weight=1)
        frame_header.grid_columnconfigure(1, weight=1)
        
        frame_judul = ctk.CTkFrame(frame_header, fg_color="transparent")
        frame_judul.grid(
            row=0, 
            column=0, 
            sticky="w", 
            padx=40, 
            pady=20
        )
        
        label_judul = ctk.CTkLabel(
            frame_judul, 
            text="WEFY", 
            font=self.huruf['title'], 
            text_color=self.warna['secondary']
        )
        label_judul.pack(anchor="w")
        
        label_subjudul = ctk.CTkLabel(
            frame_judul, 
            text="Weather for You", 
            font=self.huruf['subtitle'], 
            text_color=self.warna['text_secondary']
        )
        label_subjudul.pack(anchor="w", pady=(0, 30))
        
        frame_pencarian = ctk.CTkFrame(frame_header, fg_color="transparent")
        frame_pencarian.grid(
            row=0, 
            column=1, 
            sticky="e", 
            padx=30, 
            pady=20
        )
        
        wadah_pencarian = ctk.CTkFrame(
            frame_pencarian, 
            width=400,
            corner_radius=25, 
            fg_color=self.warna['background'], 
            border_width=2, 
            border_color=self.warna['primary']
        )
        wadah_pencarian.pack(fill="x")
        wadah_pencarian.grid_columnconfigure(0, weight=1)
        
        self.entri_kota = ctk.CTkEntry(
            wadah_pencarian, 
            width=300,
            height=50, 
            font=self.huruf['body'], 
            placeholder_text="🌍 Enter city name...", 
            corner_radius=20, 
            fg_color="transparent", 
            border_width=0, 
            placeholder_text_color=self.warna['text_muted']
        )
        self.entri_kota.grid(
            row=0, 
            column=0, 
            sticky="ew", 
            padx=(20, 10), 
            pady=10
        )
        self.entri_kota.bind("<Return>", lambda e: self.pengontrol.tangani_pencarian())
        
        self.tombol_cari = ctk.CTkButton(
            wadah_pencarian, 
            text="🔍 Search", 
            width=140, 
            height=50, 
            font=self.huruf['body_bold'], 
            corner_radius=20, 
            fg_color=self.warna['primary'], 
            hover_color=self.warna['secondary'], 
            command=self.pengontrol.tangani_pencarian
        )
        self.tombol_cari.grid(
            row=0, 
            column=1, 
            padx=(0, 20), 
            pady=10
        )

    def buat_konten_utama(self):
        frame_utama = ctk.CTkFrame(self, fg_color="transparent")
        frame_utama.grid(
            row=1, 
            column=0, 
            columnspan=2, 
            sticky="nsew", 
            padx=20, 
            pady=20
        )
        frame_utama.grid_columnconfigure(0, weight=3)
        frame_utama.grid_columnconfigure(1, weight=2)
        frame_utama.grid_rowconfigure(0, weight=1)
        frame_utama.grid_rowconfigure(1, weight=1)
        
        self.buat_kartu_cuaca_saat_ini(frame_utama)
        self.buat_bagian_ramalan(frame_utama)

    def buat_kartu_cuaca_saat_ini(self, induk):
        self.frame_cuaca_saat_ini = ctk.CTkFrame(
            induk, 
            corner_radius=20, 
            fg_color=self.warna['surface'], 
            border_width=1, 
            border_color=self.warna['primary']
        )
        self.frame_cuaca_saat_ini.grid(
            row=0, 
            column=1, 
            sticky="nsew", 
            padx=(20, 0), 
            pady=(0, 20)
        )
        
        frame_header = ctk.CTkFrame(self.frame_cuaca_saat_ini, fg_color="transparent")
        frame_header.pack(fill="x", padx=30, pady=(30, 20))
        
        label_header = ctk.CTkLabel(
            frame_header, 
            text="🌡️ Current Weather", 
            font=self.huruf['heading'], 
            text_color=self.warna['secondary']
        )
        label_header.pack(anchor="w")
        
        self.tampilan_kota = ctk.CTkLabel(
            frame_header, 
            text="Select a city to view weather", 
            font=self.huruf['body'], 
            text_color=self.warna['text_secondary']
        )
        self.tampilan_kota.pack(anchor="w", pady=(5, 0))
        
        pemisah = ctk.CTkFrame(
            self.frame_cuaca_saat_ini, 
            height=2, 
            fg_color=self.warna['primary']
        )
        pemisah.pack(fill="x", padx=30, pady=(0, 20))
        
        wadah_info = ctk.CTkFrame(self.frame_cuaca_saat_ini, fg_color="transparent")
        wadah_info.pack(fill="both", expand=True, padx=30, pady=(0, 30))
        
        self.label_info_cuaca = {}
        item_cuaca = [
            ("🌡️", "Temperature", "suhu"), 
            ("🌈", "Feels Like", "terasa"), 
            ("💧", "Humidity", "kelembapan"), 
            ("🌀", "Pressure", "tekanan"), 
            ("💨", "Wind Speed", "kecepatan_angin"), 
            ("📝", "Description", "deskripsi")
        ]
        
        for i, (ikon, label, kunci) in enumerate(item_cuaca):
            frame_item = ctk.CTkFrame(wadah_info, fg_color="transparent")
            frame_item.pack(fill="x", pady=8)
            
            label_ikon = ctk.CTkLabel(
                frame_item, 
                text=ikon, 
                font=self.huruf['body'], 
                width=30
            )
            label_ikon.pack(side="left")
            
            label_teks = ctk.CTkLabel(
                frame_item, 
                text=f"{label}:", 
                font=self.huruf['body_bold'], 
                text_color=self.warna['text_secondary'], 
                width=100
            )
            label_teks.pack(side="left", padx=(10, 20))
            
            label_nilai = ctk.CTkLabel(
                frame_item, 
                text="--", 
                font=self.huruf['body'], 
                text_color=self.warna['text_primary'], 
                wraplength=0, 
                justify="left", 
                anchor="w"
            )
            label_nilai.pack(side="left", fill="x", expand=True)
            
            self.label_info_cuaca[kunci] = label_nilai
        
        self.ikon_cuaca_besar = ctk.CTkLabel(
            wadah_info, 
            text="🌤️", 
            font=("Arial", 48)
        )
        self.ikon_cuaca_besar.pack(pady=20)
        
        self.terakhir_diperbarui = ctk.CTkLabel(
            wadah_info, 
            text="", 
            font=self.huruf['tiny'], 
            text_color=self.warna['text_muted']
        )
        self.terakhir_diperbarui.pack(pady=(10, 0))

    def buat_bagian_ramalan(self, induk):
        frame_ramalan = ctk.CTkFrame(induk, fg_color="transparent")
        frame_ramalan.grid(
            row=0, 
            column=0, 
            rowspan=2, 
            sticky="nsew", 
            padx=(0, 20)
        )
        
        label_judul = ctk.CTkLabel(
            frame_ramalan, 
            text="📅 5-Day Weather Forecast", 
            font=self.huruf['heading'], 
            text_color=self.warna['secondary']
        )
        label_judul.pack(anchor="w", pady=(0, 20))
        
        wadah_kartu = ctk.CTkFrame(frame_ramalan, fg_color="transparent")
        wadah_kartu.pack(fill="both", expand=True)
        
        for i in range(5):
            wadah_kartu.grid_columnconfigure(i, weight=1, minsize=180)
        wadah_kartu.grid_rowconfigure(0, weight=1)
        
        self.kartu_ramalan = []
        nama_hari = ["Today", "Tomorrow", "Day 3", "Day 4", "Day 5"]
        
        for i in range(5):
            kartu = self.buat_kartu_ramalan(wadah_kartu, nama_hari[i], i)
            self.kartu_ramalan.append(kartu)

    def buat_kartu_ramalan(self, induk, nama_hari, kolom):
        frame_kartu = ctk.CTkFrame(
            induk, 
            corner_radius=15, 
            fg_color=self.warna['surface'], 
            border_width=1, 
            border_color=self.warna['primary']
        )
        frame_kartu.grid(
            row=0, 
            column=kolom, 
            sticky="nsew", 
            padx=8, 
            pady=5
        )
        
        label_hari = ctk.CTkLabel(
            frame_kartu, 
            text=nama_hari, 
            font=self.huruf['body_bold'], 
            text_color=self.warna['secondary']
        )
        label_hari.pack(pady=(15, 5))
        
        label_tanggal = ctk.CTkLabel(
            frame_kartu, 
            text="", 
            font=self.huruf['small'], 
            text_color=self.warna['text_muted']
        )
        label_tanggal.pack(pady=(0, 10))
        
        label_ikon = ctk.CTkLabel(
            frame_kartu, 
            text="🌤️", 
            font=("Arial", 32)
        )
        label_ikon.pack(pady=10)
        
        label_suhu = ctk.CTkLabel(
            frame_kartu, 
            text="--°C", 
            font=self.huruf['body_bold'], 
            text_color=self.warna['text_primary']
        )
        label_suhu.pack(pady=(0, 5))
        
        label_deskripsi = ctk.CTkLabel(
            frame_kartu, 
            text="--", 
            font=self.huruf['small'], 
            text_color=self.warna['text_secondary'], 
            wraplength=0, 
            justify="center", 
            anchor="center"
        )
        label_deskripsi.pack(pady=(0, 10), fill="x", padx=10)
        
        label_minmax = ctk.CTkLabel(
            frame_kartu, 
            text="H: --° L: --°", 
            font=self.huruf['small'], 
            text_color=self.warna['text_muted']
        )
        label_minmax.pack(pady=(0, 5))
        
        label_kelembapan = ctk.CTkLabel(
            frame_kartu, 
            text="💧 --%", 
            font=self.huruf['small'], 
            text_color=self.warna['text_muted']
        )
        label_kelembapan.pack(pady=(0, 15))
        
        return {
            'frame': frame_kartu, 
            'hari': label_hari, 
            'tanggal': label_tanggal, 
            'ikon': label_ikon, 
            'suhu': label_suhu, 
            'deskripsi': label_deskripsi, 
            'minmax': label_minmax, 
            'kelembapan': label_kelembapan
        }

    def buat_status_bar(self):
        frame_status = ctk.CTkFrame(
            self, 
            height=50, 
            corner_radius=0, 
            fg_color=self.warna['surface'], 
            border_width=0
        )
        frame_status.grid(
            row=2, 
            column=0, 
            columnspan=2, 
            sticky="ew"
        )
        frame_status.grid_columnconfigure(0, weight=1)
        
        self.label_status = ctk.CTkLabel(
            frame_status, 
            text="🌟 Ready to search weather information", 
            font=self.huruf['small'], 
            text_color=self.warna['text_secondary']
        )
        self.label_status.grid(
            row=0, 
            column=0, 
            sticky="w", 
            padx=30, 
            pady=15
        )
        
        self.label_waktu = ctk.CTkLabel(
            frame_status, 
            text="", 
            font=self.huruf['small'], 
            text_color=self.warna['secondary']
        )
        self.label_waktu.grid(
            row=0, 
            column=1, 
            sticky="e", 
            padx=30, 
            pady=15
        )

    def mulai_pembaruan_waktu(self):
        self.perbarui_waktu()

    def perbarui_waktu(self):
        try:
            waktu_sekarang = datetime.now().strftime("%H:%M:%S - %d/%m/%Y")
            self.label_waktu.configure(text=f"🕐 {waktu_sekarang}")
        except Exception as e:
            print(f"Time update error: {e}")
        finally:
            self.after(1000, self.perbarui_waktu)

    def dapatkan_input_kota(self):
        return self.entri_kota.get().strip()
    
    # Alias methods untuk kompatibilitas dengan controller
    def get_city_input(self):
        return self.dapatkan_input_kota()

    def tampilkan_loading(self):
        self.tombol_cari.configure(text="⏳ Loading...", state="disabled")
        
    def sembunyikan_loading(self):
        self.tombol_cari.configure(text="🔍 Search", state="normal")
    
    # Alias methods untuk kompatibilitas dengan controller
    def show_loading(self):
        return self.tampilkan_loading()
    
    def hide_loading(self):
        return self.sembunyikan_loading()

    def dapatkan_ikon_cuaca(self, deskripsi):
        deskripsi_kecil = deskripsi.lower()
        for kunci, ikon in self.ikon_cuaca.items():
            if kunci in deskripsi_kecil:
                return ikon
        return "🌤️"

    def perbarui_status(self, pesan):
        self.label_status.configure(text=pesan)
    
    # Alias method untuk kompatibilitas dengan controller
    def update_status(self, pesan):
        return self.perbarui_status(pesan)

    def perbarui_cuaca_saat_ini(self, data_cuaca):
        teks_tampilan_kota = f"📍 {data_cuaca['city_name']}"
        if data_cuaca['country']:
            teks_tampilan_kota += f", {data_cuaca['country']}"
        self.tampilan_kota.configure(text=teks_tampilan_kota)
        
        self.label_info_cuaca['suhu'].configure(text=f"{data_cuaca['temp']:.1f}°C")
        self.label_info_cuaca['terasa'].configure(text=f"{data_cuaca['feels_like']:.1f}°C")
        self.label_info_cuaca['kelembapan'].configure(text=f"{data_cuaca['humidity']}%")
        self.label_info_cuaca['tekanan'].configure(text=f"{data_cuaca['pressure']} hPa")
        self.label_info_cuaca['kecepatan_angin'].configure(text=f"{data_cuaca['wind_speed']:.1f} m/s")
        self.label_info_cuaca['deskripsi'].configure(text=data_cuaca['description'])
        
        ikon_cuaca = self.dapatkan_ikon_cuaca(data_cuaca['description'])
        self.ikon_cuaca_besar.configure(text=ikon_cuaca)
        
        self.terakhir_diperbarui.configure(text=f"Last updated: {data_cuaca['timestamp']}")
    
    # Alias method untuk kompatibilitas dengan controller
    def update_current_weather(self, data_cuaca):
        return self.perbarui_cuaca_saat_ini(data_cuaca)

    def perbarui_ramalan(self, data_ramalan):
        for i, data_kartu in enumerate(self.kartu_ramalan):
            if i < len(data_ramalan):
                ramalan = data_ramalan[i]
                self.perbarui_kartu_ramalan(data_kartu, ramalan)
            else:
                self.reset_kartu_ramalan(data_kartu)
    
    # Alias method untuk kompatibilitas dengan controller  
    def update_forecast(self, data_ramalan):
        return self.perbarui_ramalan(data_ramalan)

    def perbarui_kartu_ramalan(self, data_kartu, ramalan):
        data_kartu['tanggal'].configure(text=ramalan['date'])
        
        ikon_cuaca = self.dapatkan_ikon_cuaca(ramalan['description'])
        data_kartu['ikon'].configure(text=ikon_cuaca)
        data_kartu['suhu'].configure(text=f"{ramalan['temp']:.0f}°C")
        data_kartu['deskripsi'].configure(text=ramalan['description'])
        data_kartu['minmax'].configure(text=f"H: {ramalan['temp_max']:.0f}° L: {ramalan['temp_min']:.0f}°")
        data_kartu['kelembapan'].configure(text=f"💧 {ramalan['humidity']}%")

    def reset_kartu_ramalan(self, data_kartu):
        data_kartu['tanggal'].configure(text="--")
        data_kartu['ikon'].configure(text="🌤️")
        data_kartu['suhu'].configure(text="--°C")
        data_kartu['deskripsi'].configure(text="No data")
        data_kartu['minmax'].configure(text="H: --° L: --°")
        data_kartu['kelembapan'].configure(text="💧 --%")