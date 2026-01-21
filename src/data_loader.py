"""
Data Loader - Carga y preprocesamiento de imágenes de hojas de banano
"""
import os
import numpy as np
import tensorflow as tf
from tensorflow.keras.preprocessing.image import ImageDataGenerator
from pathlib import Path
import sys

# Añadir ruta del proyecto
sys.path.append(str(Path(__file__).parent.parent))
from config import (
    IMG_SIZE, BATCH_SIZE, DATA_AUGMENTATION, 
    TRAIN_SPLIT, VAL_SPLIT, RANDOM_SEED
)


def create_data_generators(data_dir: str, img_size: tuple = IMG_SIZE, batch_size: int = BATCH_SIZE):
    """
    Crea generadores de datos para entrenamiento y validación con data augmentation.
    
    Args:
        data_dir: Ruta al directorio con las imágenes organizadas por clase
        img_size: Tamaño de las imágenes (altura, ancho)
        batch_size: Tamaño del batch
        
    Returns:
        train_generator, validation_generator
    """
    
    # Data Augmentation para entrenamiento
    train_datagen = ImageDataGenerator(
        rescale=1./255,
        rotation_range=DATA_AUGMENTATION['rotation_range'],
        width_shift_range=DATA_AUGMENTATION['width_shift_range'],
        height_shift_range=DATA_AUGMENTATION['height_shift_range'],
        shear_range=DATA_AUGMENTATION['shear_range'],
        zoom_range=DATA_AUGMENTATION['zoom_range'],
        horizontal_flip=DATA_AUGMENTATION['horizontal_flip'],
        vertical_flip=DATA_AUGMENTATION['vertical_flip'],
        fill_mode=DATA_AUGMENTATION['fill_mode'],
        validation_split=VAL_SPLIT / (1 - TRAIN_SPLIT)  # Proporción del split
    )
    
    # Solo normalización para validación (sin augmentation)
    val_datagen = ImageDataGenerator(
        rescale=1./255,
        validation_split=VAL_SPLIT / (1 - TRAIN_SPLIT)
    )
    
    # Generador de entrenamiento
    train_generator = train_datagen.flow_from_directory(
        data_dir,
        target_size=img_size,
        batch_size=batch_size,
        class_mode='categorical',
        subset='training',
        shuffle=True,
        seed=RANDOM_SEED
    )
    
    # Generador de validación
    validation_generator = val_datagen.flow_from_directory(
        data_dir,
        target_size=img_size,
        batch_size=batch_size,
        class_mode='categorical',
        subset='validation',
        shuffle=False,
        seed=RANDOM_SEED
    )
    
    return train_generator, validation_generator


def get_class_names(data_dir: str) -> list:
    """
    Obtiene los nombres de las clases desde las subcarpetas.
    
    Args:
        data_dir: Ruta al directorio de datos
        
    Returns:
        Lista de nombres de clases ordenados
    """
    classes = sorted([d for d in os.listdir(data_dir) 
                     if os.path.isdir(os.path.join(data_dir, d))])
    return classes


def count_images_per_class(data_dir: str) -> dict:
    """
    Cuenta el número de imágenes por clase.
    
    Args:
        data_dir: Ruta al directorio de datos
        
    Returns:
        Diccionario {clase: cantidad}
    """
    class_counts = {}
    for class_name in get_class_names(data_dir):
        class_path = os.path.join(data_dir, class_name)
        count = len([f for f in os.listdir(class_path) 
                    if f.lower().endswith(('.png', '.jpg', '.jpeg'))])
        class_counts[class_name] = count
    return class_counts


def print_dataset_info(data_dir: str):
    """
    Imprime información del dataset.
    """
    print("=" * 50)
    print("📊 INFORMACIÓN DEL DATASET")
    print("=" * 50)
    
    class_counts = count_images_per_class(data_dir)
    total = sum(class_counts.values())
    
    for class_name, count in class_counts.items():
        percentage = (count / total) * 100
        print(f"  {class_name}: {count} imágenes ({percentage:.1f}%)")
    
    print("-" * 50)
    print(f"  TOTAL: {total} imágenes")
    print(f"  Clases: {len(class_counts)}")
    print("=" * 50)


if __name__ == "__main__":
    # Test del módulo
    from config import RAW_DATA_DIR
    
    if RAW_DATA_DIR.exists():
        print_dataset_info(str(RAW_DATA_DIR))
        train_gen, val_gen = create_data_generators(str(RAW_DATA_DIR))
        print(f"\nTrain samples: {train_gen.samples}")
        print(f"Validation samples: {val_gen.samples}")
        print(f"Clases: {train_gen.class_indices}")
    else:
        print(f"⚠️ Directorio de datos no encontrado: {RAW_DATA_DIR}")
        print("Por favor, descarga el dataset primero.")
