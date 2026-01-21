"""
Script para descargar dataset de Kaggle
Ejecutar este script después de configurar kaggle.json

PRE-REQUISITOS:
1. Tener cuenta en Kaggle
2. Crear API Token: https://www.kaggle.com/settings → Create New Token
3. Guardar kaggle.json en: C:/Users/TU_USUARIO/.kaggle/kaggle.json
"""
import os
import sys
import zipfile
import shutil
from pathlib import Path

# Configurar ruta de Kaggle
os.environ['KAGGLE_CONFIG_DIR'] = str(Path.home() / '.kaggle')


def download_dataset():
    """
    Descarga el dataset de enfermedades del banano desde Kaggle.
    """
    try:
        from kaggle.api.kaggle_api_extended import KaggleApi
    except ImportError:
        print("❌ Error: Kaggle no está instalado.")
        print("   Ejecuta: pip install kaggle")
        return False
    
    # Verificar credenciales
    kaggle_json = Path.home() / '.kaggle' / 'kaggle.json'
    if not kaggle_json.exists():
        print("❌ Error: No se encontró kaggle.json")
        print(f"   Ubicación esperada: {kaggle_json}")
        print("\n📝 INSTRUCCIONES:")
        print("   1. Ve a https://www.kaggle.com/settings")
        print("   2. Click en 'Create New Token'")
        print("   3. Descarga kaggle.json")
        print(f"   4. Cópialo a: {kaggle_json.parent}")
        return False
    
    # Inicializar API
    api = KaggleApi()
    api.authenticate()
    print("✅ Autenticación exitosa con Kaggle")
    
    # Directorio de descarga
    project_dir = Path(__file__).parent
    data_dir = project_dir / "data"
    raw_dir = data_dir / "raw"
    
    data_dir.mkdir(exist_ok=True)
    raw_dir.mkdir(exist_ok=True)
    
    # Dataset a descargar (Banana Disease Recognition)
    # https://www.kaggle.com/datasets/shuvokumarbasak/banana-disease-recognition-dataset
    dataset_name = "shuvokumarbasak/banana-disease-recognition-dataset"
    
    print(f"\n📥 Descargando dataset: {dataset_name}")
    print("   Esto puede tomar unos minutos...")
    
    try:
        api.dataset_download_files(
            dataset_name,
            path=str(data_dir),
            unzip=True
        )
        print("✅ Dataset descargado exitosamente")
        
        # Organizar archivos
        organize_dataset(data_dir, raw_dir)
        
        return True
        
    except Exception as e:
        print(f"❌ Error al descargar: {e}")
        print("\n🔄 ALTERNATIVA: Descarga manual")
        print(f"   1. Ve a: https://www.kaggle.com/datasets/{dataset_name}")
        print("   2. Click en 'Download'")
        print(f"   3. Descomprime en: {raw_dir}")
        return False


def organize_dataset(data_dir: Path, raw_dir: Path):
    """
    Organiza el dataset descargado en la estructura correcta.
    """
    print("\n📁 Organizando dataset...")
    
    # Buscar carpetas de imágenes descargadas
    for item in data_dir.iterdir():
        if item.is_dir() and item.name != "raw":
            # Mover contenido a raw/
            for subitem in item.iterdir():
                dest = raw_dir / subitem.name
                if not dest.exists():
                    shutil.move(str(subitem), str(dest))
                    print(f"   ✅ Movido: {subitem.name}")
    
    # Mostrar estructura final
    print("\n📊 Estructura del dataset:")
    total_images = 0
    for class_dir in sorted(raw_dir.iterdir()):
        if class_dir.is_dir():
            count = len(list(class_dir.glob("*")))
            total_images += count
            print(f"   📂 {class_dir.name}: {count} imágenes")
    
    print(f"\n   Total: {total_images} imágenes")
    print("✅ Dataset organizado exitosamente")


def download_alternative_dataset():
    """
    Descarga dataset alternativo usando gdown (Google Drive).
    """
    try:
        import gdown
    except ImportError:
        print("Instalando gdown...")
        os.system("pip install gdown")
        import gdown
    
    print("\n📥 Descargando dataset alternativo...")
    
    # IDs de datasets en Google Drive (backups públicos)
    # Puedes añadir URLs de respaldo aquí
    
    project_dir = Path(__file__).parent
    raw_dir = project_dir / "data" / "raw"
    raw_dir.mkdir(parents=True, exist_ok=True)
    
    print("⚠️ Dataset alternativo no configurado.")
    print("   Por favor, descarga manualmente desde Kaggle.")


if __name__ == "__main__":
    print("=" * 60)
    print("🍌 DESCARGA DE DATASET - ENFERMEDADES DEL BANANO")
    print("=" * 60)
    
    success = download_dataset()
    
    if not success:
        print("\n🔄 Intentando método alternativo...")
        download_alternative_dataset()
