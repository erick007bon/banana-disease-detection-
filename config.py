"""
Configuración del proyecto de Detección de Enfermedades del Banano
"""
from pathlib import Path

# =============================================================================
# RUTAS DEL PROYECTO
# =============================================================================
BASE_DIR = Path(__file__).parent
DATA_DIR = BASE_DIR / "data"
RAW_DATA_DIR = DATA_DIR / "raw"
PROCESSED_DATA_DIR = DATA_DIR / "processed"
MODELS_DIR = BASE_DIR / "models"
RESULTS_DIR = BASE_DIR / "results"

# =============================================================================
# CLASES DE ENFERMEDADES
# =============================================================================
CLASS_NAMES = [
    "healthy",           # Hoja sana
    "sigatoka_black",    # Sigatoka Negra
    "sigatoka_yellow",   # Sigatoka Amarilla  
    "fusarium",          # Mal de Panamá
    "moko"               # Moko bacteriano
]

NUM_CLASSES = len(CLASS_NAMES)

# =============================================================================
# CONFIGURACIÓN DEL MODELO
# =============================================================================
IMG_SIZE = (224, 224)       # Tamaño de entrada para MobileNetV2
BATCH_SIZE = 32
EPOCHS = 50
LEARNING_RATE = 0.001

# =============================================================================
# DATA AUGMENTATION
# =============================================================================
DATA_AUGMENTATION = {
    "rotation_range": 40,
    "width_shift_range": 0.2,
    "height_shift_range": 0.2,
    "shear_range": 0.2,
    "zoom_range": 0.2,
    "horizontal_flip": True,
    "vertical_flip": True,
    "fill_mode": "nearest"
}

# =============================================================================
# SPLIT DE DATOS
# =============================================================================
TRAIN_SPLIT = 0.70    # 70% entrenamiento
VAL_SPLIT = 0.15      # 15% validación
TEST_SPLIT = 0.15     # 15% test

# =============================================================================
# CALLBACKS
# =============================================================================
EARLY_STOPPING_PATIENCE = 10
REDUCE_LR_PATIENCE = 5
REDUCE_LR_FACTOR = 0.2

# =============================================================================
# SEED PARA REPRODUCIBILIDAD
# =============================================================================
RANDOM_SEED = 42
