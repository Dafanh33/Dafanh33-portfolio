import threading
import tkinter.messagebox as messagebox
from model.wefymodel import WefyModel

class WefyController:
    def __init__(self, tampilan):
        self.tampilan = tampilan
        self.model_cuaca = WefyModel()
        self.sedang_memuat = False
    
    def tangani_pencarian(self):
        if self.sedang_memuat:
            return
            
        nama_kota = self.tampilan.get_city_input()
        if not nama_kota:
            messagebox.showwarning("⚠️ Input Error", "Please enter a city name")
            return
            
        thread_pencarian = threading.Thread(target=self.ambil_cuaca_threaded, args=(nama_kota,))
        thread_pencarian.daemon = True
        thread_pencarian.start()
    
    def ambil_cuaca_threaded(self, nama_kota):
        try:
            self.sedang_memuat = True
            self.tampilan.after(0, self.tampilan.show_loading)
            self.tampilan.after(0, lambda: self.tampilan.update_status(f"🔍 Searching weather for {nama_kota}..."))
            
            hasil_pencarian = self.model_cuaca.fetch_weather_data(nama_kota)
            
            if "error" in hasil_pencarian:
                self.tangani_error(hasil_pencarian)
                return
                
            data_cuaca_sekarang = self.model_cuaca.process_current_weather(hasil_pencarian["data"])
            data_prakiraan = self.model_cuaca.process_forecast_data(hasil_pencarian["data"])
            
            if data_cuaca_sekarang:
                self.tampilan.after(0, lambda: self.tampilan.update_current_weather(data_cuaca_sekarang))
                self.tampilan.after(0, lambda: self.tampilan.update_forecast(data_prakiraan))
                self.tampilan.after(0, lambda: self.tampilan.update_status(f"✅ Weather data loaded for {nama_kota}"))
            else:
                self.tampilan.after(0, lambda: messagebox.showerror("❌ Data Error", "Error processing weather data"))
                self.tampilan.after(0, lambda: self.tampilan.update_status("❌ Data processing error"))
                
        except Exception as kesalahan:
            pesan_error = str(kesalahan)[:100] + "..." if len(str(kesalahan)) > 100 else str(kesalahan)
            self.tampilan.after(0, lambda: messagebox.showerror("❌ Error", f"An unexpected error occurred: {pesan_error}"))
            self.tampilan.after(0, lambda: self.tampilan.update_status("❌ Unexpected error"))
        finally:
            self.sedang_memuat = False
            self.tampilan.after(0, self.tampilan.hide_loading)
    
    def tangani_error(self, hasil_error):
        tipe_error = hasil_error.get("error")
        pesan_error = hasil_error.get("message", "Unknown error occurred")
        
        judul_error = {
            "city_not_found": "❌ City Not Found",
            "api_key_invalid": "❌ API Error", 
            "api_error": "❌ API Error",
            "timeout": "⏰ Timeout",
            "connection_error": "🌐 Connection Error",
            "json_error": "❌ Data Error",
            "unexpected": "❌ Error"
        }
        
        pesan_status = {
            "city_not_found": "❌ City not found",
            "api_key_invalid": "❌ API key error",
            "api_error": f"❌ API Error: {hasil_error.get('status_code', 'Unknown')}",
            "timeout": "❌ Request timeout",
            "connection_error": "❌ Connection error", 
            "json_error": "❌ Invalid response",
            "unexpected": "❌ Unexpected error"
        }
        
        judul = judul_error.get(tipe_error, "❌ Error")
        status = pesan_status.get(tipe_error, "❌ Error occurred")
        
        self.tampilan.after(0, lambda: messagebox.showerror(judul, pesan_error))
        self.tampilan.after(0, lambda: self.tampilan.update_status(status))