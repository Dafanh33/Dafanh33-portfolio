import tkinter.messagebox as messagebox
from view.tampilanwefy import WefyView
from controller.wefycontroller import WefyController

def main():
    try:
        pengontrol = WefyController(None)
        aplikasi = WefyView(pengontrol)
        pengontrol.tampilan = aplikasi
        aplikasi.mainloop()
    except Exception as kesalahan:
        print(f"Application startup error: {kesalahan}")
        messagebox.showerror("❌ Application Error", f"Failed to start WEVY Weather App:\n{str(kesalahan)}")

if __name__ == "__main__":
    main()