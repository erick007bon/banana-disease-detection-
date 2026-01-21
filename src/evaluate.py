"""
Evaluate - Evaluación del modelo entrenado
"""
import os
import sys
from pathlib import Path
import numpy as np
import matplotlib.pyplot as plt
import seaborn as sns
from sklearn.metrics import classification_report, confusion_matrix
import tensorflow as tf

sys.path.append(str(Path(__file__).parent.parent))

from config import MODELS_DIR, RESULTS_DIR, RAW_DATA_DIR, IMG_SIZE, BATCH_SIZE
from src.data_loader import create_data_generators, get_class_names


def load_trained_model(model_path: str = None) -> tf.keras.Model:
    """
    Carga el modelo entrenado.
    
    Args:
        model_path: Ruta al modelo .keras
        
    Returns:
        Modelo cargado
    """
    if model_path is None:
        model_path = str(MODELS_DIR / "best_model.keras")
    
    print(f"📂 Cargando modelo desde: {model_path}")
    model = tf.keras.models.load_model(model_path)
    print("✅ Modelo cargado exitosamente")
    
    return model


def evaluate_model(model, test_generator):
    """
    Evalúa el modelo en el conjunto de test/validación.
    
    Args:
        model: Modelo entrenado
        test_generator: Generador de datos de test
        
    Returns:
        Diccionario con métricas
    """
    print("\n🔍 Evaluando modelo...")
    
    # Obtener predicciones
    test_generator.reset()
    predictions = model.predict(test_generator, verbose=1)
    y_pred = np.argmax(predictions, axis=1)
    y_true = test_generator.classes
    
    # Nombres de clases
    class_names = list(test_generator.class_indices.keys())
    
    # Calcular métricas
    results = {
        'y_true': y_true,
        'y_pred': y_pred,
        'predictions_proba': predictions,
        'class_names': class_names
    }
    
    return results


def plot_confusion_matrix(y_true, y_pred, class_names, save_path: str = None):
    """
    Genera y guarda la matriz de confusión.
    """
    cm = confusion_matrix(y_true, y_pred)
    
    plt.figure(figsize=(10, 8))
    sns.heatmap(
        cm, 
        annot=True, 
        fmt='d', 
        cmap='Blues',
        xticklabels=class_names,
        yticklabels=class_names,
        square=True,
        linewidths=0.5
    )
    plt.title('🔢 Matriz de Confusión', fontsize=16, fontweight='bold')
    plt.xlabel('Predicción', fontsize=12)
    plt.ylabel('Real', fontsize=12)
    plt.xticks(rotation=45, ha='right')
    plt.yticks(rotation=0)
    plt.tight_layout()
    
    if save_path:
        plt.savefig(save_path, dpi=150, bbox_inches='tight')
        print(f"✅ Matriz de confusión guardada: {save_path}")
    
    plt.show()


def generate_classification_report(y_true, y_pred, class_names, save_path: str = None):
    """
    Genera y guarda el reporte de clasificación.
    """
    report = classification_report(y_true, y_pred, target_names=class_names)
    
    print("\n" + "=" * 60)
    print("📊 REPORTE DE CLASIFICACIÓN")
    print("=" * 60)
    print(report)
    print("=" * 60)
    
    if save_path:
        with open(save_path, 'w', encoding='utf-8') as f:
            f.write("REPORTE DE CLASIFICACIÓN - DETECCIÓN DE ENFERMEDADES DEL BANANO\n")
            f.write("=" * 60 + "\n\n")
            f.write(report)
            f.write("\n" + "=" * 60 + "\n")
        print(f"✅ Reporte guardado: {save_path}")
    
    return report


def plot_predictions_sample(model, test_generator, num_samples: int = 9, save_path: str = None):
    """
    Muestra ejemplos de predicciones.
    """
    class_names = list(test_generator.class_indices.keys())
    
    # Obtener un batch de imágenes
    test_generator.reset()
    images, labels = next(test_generator)
    predictions = model.predict(images, verbose=0)
    
    # Mostrar ejemplos
    fig, axes = plt.subplots(3, 3, figsize=(12, 12))
    axes = axes.flatten()
    
    for i, ax in enumerate(axes):
        if i >= len(images):
            break
            
        img = images[i]
        true_label = class_names[np.argmax(labels[i])]
        pred_label = class_names[np.argmax(predictions[i])]
        confidence = np.max(predictions[i]) * 100
        
        ax.imshow(img)
        
        # Color según si es correcto o no
        color = 'green' if true_label == pred_label else 'red'
        ax.set_title(f"Real: {true_label}\nPred: {pred_label} ({confidence:.1f}%)", 
                    color=color, fontsize=10)
        ax.axis('off')
    
    plt.suptitle('🖼️ Ejemplos de Predicciones', fontsize=16, fontweight='bold')
    plt.tight_layout()
    
    if save_path:
        plt.savefig(save_path, dpi=150, bbox_inches='tight')
        print(f"✅ Ejemplos guardados: {save_path}")
    
    plt.show()


def run_evaluation(model_path: str = None, data_dir: str = None):
    """
    Ejecuta la evaluación completa del modelo.
    """
    if data_dir is None:
        data_dir = str(RAW_DATA_DIR)
    
    print("\n" + "=" * 60)
    print("🍌 EVALUACIÓN - DETECCIÓN DE ENFERMEDADES DEL BANANO")
    print("=" * 60)
    
    # Crear directorio de resultados
    RESULTS_DIR.mkdir(parents=True, exist_ok=True)
    
    # 1. Cargar modelo
    model = load_trained_model(model_path)
    
    # 2. Cargar datos de validación
    print("\n📊 Cargando datos de validación...")
    _, val_gen = create_data_generators(data_dir)
    print(f"   - Imágenes de validación: {val_gen.samples}")
    
    # 3. Evaluar
    results = evaluate_model(model, val_gen)
    
    # 4. Generar visualizaciones
    print("\n📈 Generando visualizaciones...")
    
    # Matriz de confusión
    cm_path = str(RESULTS_DIR / "confusion_matrix.png")
    plot_confusion_matrix(
        results['y_true'], 
        results['y_pred'], 
        results['class_names'],
        cm_path
    )
    
    # Reporte de clasificación
    report_path = str(RESULTS_DIR / "classification_report.txt")
    generate_classification_report(
        results['y_true'],
        results['y_pred'],
        results['class_names'],
        report_path
    )
    
    # Ejemplos de predicciones
    samples_path = str(RESULTS_DIR / "prediction_samples.png")
    plot_predictions_sample(model, val_gen, save_path=samples_path)
    
    # 5. Calcular accuracy final
    accuracy = np.mean(results['y_true'] == results['y_pred'])
    
    print("\n" + "=" * 60)
    print("✅ EVALUACIÓN COMPLETADA")
    print("=" * 60)
    print(f"🏆 Accuracy Final: {accuracy:.4f} ({accuracy*100:.2f}%)")
    print(f"📁 Resultados guardados en: {RESULTS_DIR}")
    print("=" * 60)
    
    return results


if __name__ == "__main__":
    run_evaluation()
