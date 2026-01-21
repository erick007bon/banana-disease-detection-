"""
Model - Arquitectura CNN con Transfer Learning (MobileNetV2)
"""
import tensorflow as tf
from tensorflow.keras import layers, models
from tensorflow.keras.applications import MobileNetV2
from tensorflow.keras.optimizers import Adam
import sys
from pathlib import Path

sys.path.append(str(Path(__file__).parent.parent))
from config import IMG_SIZE, NUM_CLASSES, LEARNING_RATE


def create_model(num_classes: int = NUM_CLASSES, 
                 img_size: tuple = IMG_SIZE,
                 learning_rate: float = LEARNING_RATE,
                 trainable_base: bool = False) -> tf.keras.Model:
    """
    Crea el modelo CNN usando Transfer Learning con MobileNetV2.
    
    Arquitectura:
    - MobileNetV2 (pre-entrenado en ImageNet) - Extractor de características
    - GlobalAveragePooling2D - Reduce dimensionalidad
    - Dense(256) + ReLU + Dropout - Capa densa personalizada
    - Dense(num_classes) + Softmax - Clasificación final
    
    Args:
        num_classes: Número de clases a clasificar
        img_size: Tamaño de entrada (height, width)
        learning_rate: Tasa de aprendizaje
        trainable_base: Si True, permite entrenar las capas base
        
    Returns:
        Modelo compilado listo para entrenar
    """
    
    # 1. Cargar modelo base pre-entrenado (sin la capa superior)
    base_model = MobileNetV2(
        weights='imagenet',
        include_top=False,
        input_shape=(*img_size, 3)
    )
    
    # 2. Congelar capas del modelo base (Transfer Learning)
    base_model.trainable = trainable_base
    
    # 3. Construir el modelo completo
    model = models.Sequential([
        # Capa de entrada
        layers.InputLayer(input_shape=(*img_size, 3)),
        
        # Modelo base (MobileNetV2)
        base_model,
        
        # Capas personalizadas
        layers.GlobalAveragePooling2D(),
        layers.BatchNormalization(),
        layers.Dense(256, activation='relu'),
        layers.Dropout(0.5),
        layers.Dense(128, activation='relu'),
        layers.Dropout(0.3),
        layers.Dense(num_classes, activation='softmax')
    ])
    
    # 4. Compilar modelo
    model.compile(
        optimizer=Adam(learning_rate=learning_rate),
        loss='categorical_crossentropy',
        metrics=['accuracy', tf.keras.metrics.Precision(), tf.keras.metrics.Recall()]
    )
    
    return model


def create_simple_cnn(num_classes: int = NUM_CLASSES,
                      img_size: tuple = IMG_SIZE) -> tf.keras.Model:
    """
    Crea una CNN simple desde cero (sin Transfer Learning).
    Útil para comparar rendimiento o cuando no hay internet.
    
    Args:
        num_classes: Número de clases
        img_size: Tamaño de entrada
        
    Returns:
        Modelo compilado
    """
    
    model = models.Sequential([
        # Bloque 1
        layers.Conv2D(32, (3, 3), activation='relu', input_shape=(*img_size, 3)),
        layers.BatchNormalization(),
        layers.MaxPooling2D((2, 2)),
        
        # Bloque 2
        layers.Conv2D(64, (3, 3), activation='relu'),
        layers.BatchNormalization(),
        layers.MaxPooling2D((2, 2)),
        
        # Bloque 3
        layers.Conv2D(128, (3, 3), activation='relu'),
        layers.BatchNormalization(),
        layers.MaxPooling2D((2, 2)),
        
        # Bloque 4
        layers.Conv2D(256, (3, 3), activation='relu'),
        layers.BatchNormalization(),
        layers.MaxPooling2D((2, 2)),
        
        # Clasificador
        layers.Flatten(),
        layers.Dense(512, activation='relu'),
        layers.Dropout(0.5),
        layers.Dense(num_classes, activation='softmax')
    ])
    
    model.compile(
        optimizer=Adam(learning_rate=0.001),
        loss='categorical_crossentropy',
        metrics=['accuracy']
    )
    
    return model


def print_model_summary(model: tf.keras.Model):
    """
    Imprime resumen del modelo de forma legible.
    """
    print("=" * 60)
    print("🧠 ARQUITECTURA DEL MODELO CNN")
    print("=" * 60)
    model.summary()
    print("=" * 60)
    
    # Contar parámetros
    trainable = sum([tf.keras.backend.count_params(w) for w in model.trainable_weights])
    non_trainable = sum([tf.keras.backend.count_params(w) for w in model.non_trainable_weights])
    
    print(f"\n📊 PARÁMETROS:")
    print(f"  Entrenables: {trainable:,}")
    print(f"  No entrenables: {non_trainable:,}")
    print(f"  Total: {trainable + non_trainable:,}")


if __name__ == "__main__":
    # Test del módulo
    print("Creando modelo con Transfer Learning (MobileNetV2)...")
    model = create_model()
    print_model_summary(model)
    
    print("\n\nCreando modelo CNN simple...")
    simple_model = create_simple_cnn()
    print_model_summary(simple_model)
