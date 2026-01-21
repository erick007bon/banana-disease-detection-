"""
Train - Script de entrenamiento del modelo CNN
"""
import os
import sys
from pathlib import Path
import matplotlib.pyplot as plt
import numpy as np
import tensorflow as tf
from datetime import datetime

# Añadir ruta del proyecto
sys.path.append(str(Path(__file__).parent.parent))

from config import (
    RAW_DATA_DIR, MODELS_DIR, RESULTS_DIR,
    EPOCHS, BATCH_SIZE, IMG_SIZE,
    EARLY_STOPPING_PATIENCE, REDUCE_LR_PATIENCE, REDUCE_LR_FACTOR,
    RANDOM_SEED
)
from src.data_loader import create_data_generators, print_dataset_info
from src.model import create_model, print_model_summary


def setup_callbacks(model_save_path: str):
    """
    Configura callbacks para el entrenamiento.
    
    Callbacks:
    - ModelCheckpoint: Guarda el mejor modelo
    - EarlyStopping: Detiene si no mejora
    - ReduceLROnPlateau: Reduce learning rate
    - TensorBoard: Visualización (opcional)
    
    Args:
        model_save_path: Ruta donde guardar el modelo
        
    Returns:
        Lista de callbacks
    """
    
    callbacks = [
        # Guardar mejor modelo
        tf.keras.callbacks.ModelCheckpoint(
            filepath=model_save_path,
            monitor='val_accuracy',
            mode='max',
            save_best_only=True,
            verbose=1
        ),
        
        # Detener si no mejora
        tf.keras.callbacks.EarlyStopping(
            monitor='val_loss',
            patience=EARLY_STOPPING_PATIENCE,
            restore_best_weights=True,
            verbose=1
        ),
        
        # Reducir learning rate
        tf.keras.callbacks.ReduceLROnPlateau(
            monitor='val_loss',
            factor=REDUCE_LR_FACTOR,
            patience=REDUCE_LR_PATIENCE,
            min_lr=1e-7,
            verbose=1
        )
    ]
    
    return callbacks


def plot_training_history(history, save_path: str = None):
    """
    Genera gráficos del historial de entrenamiento.
    
    Args:
        history: Historial de Keras
        save_path: Ruta para guardar el gráfico
    """
    
    fig, axes = plt.subplots(1, 2, figsize=(14, 5))
    
    # Accuracy
    axes[0].plot(history.history['accuracy'], label='Train Accuracy', linewidth=2)
    axes[0].plot(history.history['val_accuracy'], label='Val Accuracy', linewidth=2)
    axes[0].set_title('📈 Accuracy por Época', fontsize=14, fontweight='bold')
    axes[0].set_xlabel('Época')
    axes[0].set_ylabel('Accuracy')
    axes[0].legend()
    axes[0].grid(True, alpha=0.3)
    
    # Loss
    axes[1].plot(history.history['loss'], label='Train Loss', linewidth=2)
    axes[1].plot(history.history['val_loss'], label='Val Loss', linewidth=2)
    axes[1].set_title('📉 Loss por Época', fontsize=14, fontweight='bold')
    axes[1].set_xlabel('Época')
    axes[1].set_ylabel('Loss')
    axes[1].legend()
    axes[1].grid(True, alpha=0.3)
    
    plt.tight_layout()
    
    if save_path:
        plt.savefig(save_path, dpi=150, bbox_inches='tight')
        print(f"✅ Gráfico guardado en: {save_path}")
    
    plt.show()


def train(data_dir: str = None, epochs: int = EPOCHS, batch_size: int = BATCH_SIZE):
    """
    Función principal de entrenamiento.
    
    Args:
        data_dir: Directorio con los datos
        epochs: Número de épocas
        batch_size: Tamaño del batch
        
    Returns:
        model, history
    """
    
    # Configurar semilla para reproducibilidad
    tf.random.set_seed(RANDOM_SEED)
    np.random.seed(RANDOM_SEED)
    
    # Directorio de datos
    if data_dir is None:
        data_dir = str(RAW_DATA_DIR)
    
    print("\n" + "=" * 60)
    print("🍌 ENTRENAMIENTO - DETECCIÓN DE ENFERMEDADES DEL BANANO")
    print("=" * 60)
    print(f"📅 Fecha: {datetime.now().strftime('%Y-%m-%d %H:%M:%S')}")
    print(f"📁 Datos: {data_dir}")
    print(f"🔢 Épocas: {epochs}")
    print(f"📦 Batch size: {batch_size}")
    print("=" * 60)
    
    # 1. Cargar datos
    print("\n📊 PASO 1: Cargando datos...")
    print_dataset_info(data_dir)
    train_gen, val_gen = create_data_generators(data_dir, batch_size=batch_size)
    
    num_classes = len(train_gen.class_indices)
    class_names = list(train_gen.class_indices.keys())
    
    print(f"\n✅ Datos cargados:")
    print(f"   - Train: {train_gen.samples} imágenes")
    print(f"   - Validation: {val_gen.samples} imágenes")
    print(f"   - Clases: {class_names}")
    
    # 2. Crear modelo
    print("\n🧠 PASO 2: Creando modelo CNN...")
    model = create_model(num_classes=num_classes)
    print_model_summary(model)
    
    # 3. Configurar callbacks
    print("\n⚙️ PASO 3: Configurando callbacks...")
    MODELS_DIR.mkdir(parents=True, exist_ok=True)
    model_path = str(MODELS_DIR / "best_model.keras")
    callbacks = setup_callbacks(model_path)
    print(f"   - Modelo se guardará en: {model_path}")
    
    # 4. Entrenar
    print("\n🚀 PASO 4: Iniciando entrenamiento...")
    print("-" * 60)
    
    history = model.fit(
        train_gen,
        validation_data=val_gen,
        epochs=epochs,
        callbacks=callbacks,
        verbose=1
    )
    
    # 5. Guardar resultados
    print("\n📊 PASO 5: Guardando resultados...")
    RESULTS_DIR.mkdir(parents=True, exist_ok=True)
    
    # Gráfico de entrenamiento
    history_plot_path = str(RESULTS_DIR / "training_history.png")
    plot_training_history(history, history_plot_path)
    
    # Resultados finales
    print("\n" + "=" * 60)
    print("✅ ENTRENAMIENTO COMPLETADO")
    print("=" * 60)
    
    best_val_acc = max(history.history['val_accuracy'])
    best_epoch = history.history['val_accuracy'].index(best_val_acc) + 1
    
    print(f"🏆 Mejor Accuracy: {best_val_acc:.4f} (Época {best_epoch})")
    print(f"💾 Modelo guardado: {model_path}")
    print(f"📈 Gráficos: {history_plot_path}")
    print("=" * 60)
    
    return model, history


if __name__ == "__main__":
    import argparse
    
    parser = argparse.ArgumentParser(description='Entrenar modelo CNN para enfermedades del banano')
    parser.add_argument('--epochs', type=int, default=EPOCHS, help='Número de épocas')
    parser.add_argument('--batch_size', type=int, default=BATCH_SIZE, help='Tamaño del batch')
    parser.add_argument('--data_dir', type=str, default=None, help='Directorio de datos')
    
    args = parser.parse_args()
    
    train(
        data_dir=args.data_dir,
        epochs=args.epochs,
        batch_size=args.batch_size
    )
