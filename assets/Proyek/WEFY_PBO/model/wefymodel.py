import requests
import json
from datetime import datetime

class WefyModel:
    def __init__(self):
        self.kunci_api = "1921ac6bad0a5d9d7f7bf10e955cccdc"
        
    def fetch_weather_data(self, kota):
        try:
            url = f"https://api.openweathermap.org/data/2.5/forecast?q={kota}&appid={self.kunci_api}&units=metric"
            respon = requests.get(url, timeout=10)
            
            if respon.status_code == 404:
                return {"error": "city_not_found", "message": f"City '{kota}' not found. Please check the spelling."}
            elif respon.status_code == 401:
                return {"error": "api_key_invalid", "message": "Invalid API key. Please check your configuration."}
            elif respon.status_code != 200:
                return {"error": "api_error", "message": f"API Error: {respon.status_code}"}

            data = respon.json()
            return {"success": True, "data": data}
            
        except requests.exceptions.Timeout:
            return {"error": "timeout", "message": "Request timeout. Please check your internet connection and try again."}
        except requests.exceptions.ConnectionError:
            return {"error": "connection_error", "message": "Unable to connect to weather service. Please check your internet connection."}
        except json.JSONDecodeError:
            return {"error": "json_error", "message": "Invalid response from weather service. Please try again."}
        except Exception as kesalahan:
            return {"error": "unexpected", "message": f"An unexpected error occurred: {str(kesalahan)}"}
    
    def process_current_weather(self, data):
        if not data or 'list' not in data or not data['list']:
            return None
            
        cuaca_saat_ini = data['list'][0]
        info_kota = data.get('city', {})
        
        data_utama = cuaca_saat_ini.get('main', {})
        data_cuaca = cuaca_saat_ini.get('weather', [{}])[0]
        data_angin = cuaca_saat_ini.get('wind', {})
        
        return {
            'city_name': info_kota.get('name', 'Unknown'),
            'country': info_kota.get('country', ''),
            'temp': data_utama.get('temp', 0),
            'feels_like': data_utama.get('feels_like', 0),
            'humidity': data_utama.get('humidity', 0),
            'pressure': data_utama.get('pressure', 0),
            'wind_speed': data_angin.get('speed', 0),
            'description': data_cuaca.get('description', 'Unknown').title(),
            'timestamp': datetime.now().strftime("%H:%M - %d/%m/%Y")
        }
    
    def process_forecast_data(self, data):
        daftar_prakiraan = data.get('list', [])
        if not daftar_prakiraan:
            return []
            
        prakiraan_harian = []
        tanggal_saat_ini = None
        
        for prakiraan in daftar_prakiraan:
            try:
                waktu_dt = prakiraan.get('dt_txt', '')
                if not waktu_dt:
                    continue
                    
                tanggal_prakiraan = datetime.strptime(waktu_dt, '%Y-%m-%d %H:%M:%S').date()
                jam_prakiraan = datetime.strptime(waktu_dt, '%Y-%m-%d %H:%M:%S').hour
                
                if tanggal_saat_ini != tanggal_prakiraan:
                    prakiraan_harian.append(prakiraan)
                    tanggal_saat_ini = tanggal_prakiraan
                elif jam_prakiraan == 12:
                    prakiraan_harian[-1] = prakiraan
                    
                if len(prakiraan_harian) >= 5:
                    break
                    
            except (ValueError, KeyError) as kesalahan:
                continue
        
        prakiraan_diproses = []
        for i, prakiraan in enumerate(prakiraan_harian):
            try:
                waktu_dt = prakiraan.get('dt_txt', '')
                string_tanggal = ""
                if waktu_dt:
                    objek_tanggal = datetime.strptime(waktu_dt, '%Y-%m-%d %H:%M:%S')
                    string_tanggal = objek_tanggal.strftime('%d %b')
                
                data_utama = prakiraan.get('main', {})
                data_cuaca = prakiraan.get('weather', [{}])[0]
                
                prakiraan_diproses.append({
                    'date': string_tanggal,
                    'temp': data_utama.get('temp', 0),
                    'temp_min': data_utama.get('temp_min', 0),
                    'temp_max': data_utama.get('temp_max', 0),
                    'humidity': data_utama.get('humidity', 0),
                    'description': data_cuaca.get('description', 'Unknown').title()
                })
            except Exception as kesalahan:
                continue
                
        return prakiraan_diproses