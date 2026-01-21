"""
Predict - Predicción sobre nuevas imágenes
"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image
import tensorflow as tf
import matplotlib.pyplot as plt

sys.path.append(str(Path(__file__).parent.parent))

from config import MODELS_DIR, IMG_SIZE, CLASS_NAMES


def load_model_for_prediction(model_path: str = None) -> tf.keras.Model:
    """
    Carga el modelo entrenado para predicción.
    """
    if model_path is None:
        model_path = str(MODELS_DIR / "best_model.keras")
    
    model = tf.keras.models.load_model(model_path)
    return model


def preprocess_image(image_path: str, img_size: tuple = IMG_SIZE) -> np.ndarray:
    """
    Preprocesa una imagen para predicción.
    
    Args:
        image_path: Ruta a la imagen
        img_size: Tamaño objetivo (height, width)
        
    Returns:
        Array numpy normalizado con forma (1, height, width, 3)
    """
    # Cargar imagen
    img = Image.open(image_path)
    
    # Convertir a RGB si es necesario
    if img.mode != 'RGB':
        img = img.convert('RGB')
    
    # Redimensionar
    img = img.resize(img_size)
    
    # Convertir a array y normalizar
    img_array = np.array(img) / 255.0
    
    # Añadir dimensión de batch
    img_array = np.expand_dims(img_array, axis=0)
    
    return img_array


def predict_single_image(model, image_path: str, class_names: list = CLASS_NAMES):
    """
    Realiza predicción sobre una imagen.
    
    Args:
        model: Modelo entrenado
        image_path: Ruta a la imagen
        class_names: Lista de nombres de clases
        
    Returns:
        Diccionario con predicción y probabilidades
    """
    # Preprocesar
    img_array = preprocess_image(image_path)
    
    # Predecir
    predictions = model.predict(img_array, verbose=0)[0]
    
    # Obtener clase predicha
    predicted_class_idx = np.argmax(predictions)
    predicted_class = class_names[predicted_class_idx]
    confidence = predictions[predicted_class_idx]
    
    # Crear diccionario de resultados
    result = {
        'predicted_class': predicted_class,
        'confidence': float(confidence),
        'all_probabilities': {
            class_names[i]: float(predictions[i]) 
            for i in range(len(class_names))
        }
    }
    
    return result


def predict_and_visualize(model, image_path: str, class_names: list = CLASS_NAMES):
    """
    Realiza predicción y muestra visualización.
    """
    result = predict_single_image(model, image_path, class_names)
    
    # Crear visualización
    fig, axes = plt.subplots(1, 2, figsize=(12, 5))
    
    # Mostrar imagen
    img = Image.open(image_path)
    axes[0].imshow(img)
    axes[0].set_title(f"🍌 Predicción: {result['predicted_class']}\n"
                      f"Confianza: {result['confidence']*100:.1f}%",
                      fontsize=14, fontweight='bold')
    axes[0].axis('off')
    
    # Mostrar probabilidades
    probs = list(result['all_probabilities'].values())
    names = list(result['all_probabilities'].keys())
    colors = ['#2ecc71' if p == max(probs) else '#3498db' for p in probs]
    
    bars = axes[1].barh(names, [p*100 for p in probs], color=colors)
    axes[1].set_xlabel('Probabilidad (%)', fontsize=12)
    axes[1].set_title('📊 Probabilidades por Clase', fontsize=14, fontweight='bold')
    axes[1].set_xlim(0, 100)
    
    # Añadir valores en las barras
    for bar, prob in zip(bars, probs):
        axes[1].text(bar.get_width() + 1, bar.get_y() + bar.get_height()/2,
                    f'{prob*100:.1f}%', va='center', fontsize=10)
    
    plt.tight_layout()
    plt.show()
    
    return result


def batch_predict(model, image_folder: str, class_names: list = CLASS_NAMES):
    """
    Realiza predicción sobre múltiples imágenes.
    
    Args:
        model: Modelo entrenado
        image_folder: Carpeta con imágenes
        class_names: Lista de nombres de clases
        
    Returns:
        Lista de resultados
    """
    from pathlib import Path
    
    image_folder = Path(image_folder)
    image_extensions = {'.jpg', '.jpeg', '.png', '.bmp'}
    
    results = []
    
    for img_path in image_folder.iterdir():
        if img_path.suffix.lower() in image_extensions:
            result = predict_single_image(model, str(img_path), class_names)
            result['image_path'] = str(img_path)
            results.append(result)
            print(f"✅ {img_path.name}: {result['predicted_class']} ({result['confidence']*100:.1f}%)")
    
    return results


def get_disease_info(disease_name: str) -> dict:
    """
    Devuelve información sobre la enfermedad detectada.
    """
    info = {
        'healthy': {
            'nombre_es': 'Hoja Sana',
            'descripcion': 'La hoja no presenta síntomas de enfermedad.',
            'accion': 'Mantener prácticas de cultivo actuales.',
            'severidad': 'Ninguna'
        },
        'sigatoka_black': {
            'nombre_es': 'Sigatoka Negra',
            'descripcion': 'Causada por Mycosphaerella fijiensis. Manchas negras alargadas.',
            'accion': 'Aplicar fungicidas sistémicos. Eliminar hojas afectadas.',
            'severidad': 'Alta - Puede reducir producción 50%'
        },
        'sigatoka_yellow': {
            'nombre_es': 'Sigatoka Amarilla',
            'descripcion': 'Causada por Mycosphaerella musicola. Manchas amarillas.',
            'accion': 'Aplicar fungicidas preventivos. Mejorar drenaje.',
            'severidad': 'Media - Reducción 30-40%'
        },
        'fusarium': {
            'nombre_es': 'Fusarium (Mal de Panamá)',
            'descripcion': 'Causada por Fusarium oxysporum. Marchitez vascular.',
            'accion': 'No hay cura. Eliminar planta completa. Cuarentena.',
            'severidad': 'Crítica - Mortal para la planta'
        },
        'moko': {
            'nombre_es': 'Moko Bacteriano',
            'descripcion': 'Causada por Ralstonia solanacearum. Pudrición interna.',
            'accion': 'Eliminar plantas infectadas. Desinfectar herramientas.',
            'severidad': 'Crítica - Altamente contagioso'
        }
    }
    
    return info.get(disease_name.lower(), {'descripcion': 'Información no disponible'})


if __name__ == "__main__":
    import argparse
    
    parser = argparse.ArgumentParser(description='Predecir enfermedad en hoja de banano')
    parser.add_argument('--image', type=str, required=True, help='Ruta a la imagen')
    parser.add_argument('--model', type=str, default=None, help='Ruta al modelo')
    
    args = parser.parse_args()
    
    # Cargar modelo
    model = load_model_for_prediction(args.model)
    
    # Predecir
    result = predict_and_visualize(model, args.image)
    
    # Mostrar información de la enfermedad
    disease_info = get_disease_info(result['predicted_class'])
    print("\n" + "=" * 50)
    print("🦠 INFORMACIÓN DE LA ENFERMEDAD")
    print("=" * 50)
    for key, value in disease_info.items():
        print(f"  {key}: {value}")
    print("=" * 50)
