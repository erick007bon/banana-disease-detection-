"""
🍌 Detector de Enfermedades del Banano
Aplicación web con Streamlit para clasificar enfermedades en hojas de banano
Autor: Erick Reinaldo Flores Zambrano
"""

import streamlit as st
import tensorflow as tf
import numpy as np
from PIL import Image
import json
import os

# Configuración de página
st.set_page_config(
    page_title="🍌 Detector de Enfermedades del Banano",
    page_icon="🍌",
    layout="wide",
    initial_sidebar_state="expanded"
)

# CSS personalizado
st.markdown("""
<style>
    .main-header {
        font-size: 2.5rem;
        font-weight: bold;
        text-align: center;
        color: #2E7D32;
        margin-bottom: 1rem;
    }
    .sub-header {
        font-size: 1.2rem;
        text-align: center;
        color: #666;
        margin-bottom: 2rem;
    }
    .result-box {
        padding: 1.5rem;
        border-radius: 10px;
        margin: 1rem 0;
    }
    .healthy {
        background: linear-gradient(135deg, #4CAF50 0%, #8BC34A 100%);
        color: white;
    }
    .disease {
        background: linear-gradient(135deg, #f44336 0%, #ff9800 100%);
        color: white;
    }
    .metric-card {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        padding: 1rem;
        border-radius: 10px;
        color: white;
        text-align: center;
    }
</style>
""", unsafe_allow_html=True)

# Cargar modelo
@st.cache_resource
def load_model():
    """Cargar modelo entrenado"""
    model_path = os.path.join(os.path.dirname(__file__), '..', 'banana_disease_model.keras')
    if not os.path.exists(model_path):
        model_path = 'banana_disease_model.keras'
    return tf.keras.models.load_model(model_path)

# Clases del modelo
CLASSES = ['fusarium_wilt', 'healthy', 'natural_death_leaf', 'rhizome_root']

# Información de enfermedades
DISEASE_INFO = {
    'fusarium_wilt': {
        'nombre': '🔴 Fusarium Wilt (Mal de Panamá)',
        'descripcion': 'Enfermedad causada por el hongo Fusarium oxysporum. Afecta el sistema vascular de la planta.',
        'sintomas': ['Amarillamiento de hojas', 'Marchitez', 'Necrosis del pseudotallo'],
        'recomendacion': 'Remover plantas infectadas inmediatamente. Desinfectar herramientas. No replantar en el mismo lugar por 3-5 años.',
        'severidad': 'ALTA'
    },
    'healthy': {
        'nombre': '🟢 Planta Saludable',
        'descripcion': 'La planta se encuentra en buen estado de salud.',
        'sintomas': ['Sin síntomas de enfermedad'],
        'recomendacion': 'Mantener prácticas de cultivo actuales. Monitoreo regular.',
        'severidad': 'NINGUNA'
    },
    'natural_death_leaf': {
        'nombre': '🟡 Muerte Natural de Hoja',
        'descripcion': 'Proceso natural de envejecimiento de la hoja. No es una enfermedad.',
        'sintomas': ['Amarillamiento gradual', 'Secado de hojas viejas'],
        'recomendacion': 'Remover hojas secas para mejorar circulación de aire. Proceso normal.',
        'severidad': 'BAJA'
    },
    'rhizome_root': {
        'nombre': '🟠 Problema de Raíz/Rizoma',
        'descripcion': 'Afectación en el sistema radicular o rizoma de la planta.',
        'sintomas': ['Debilitamiento general', 'Pudrición de raíces', 'Mal anclaje'],
        'recomendacion': 'Mejorar drenaje del suelo. Aplicar fungicida en raíces. Evitar exceso de riego.',
        'severidad': 'MEDIA'
    }
}

def preprocess_image(image):
    """Preprocesar imagen para el modelo"""
    img = image.resize((224, 224))
    img_array = np.array(img) / 255.0
    img_array = np.expand_dims(img_array, axis=0)
    return img_array

def predict(model, image):
    """Realizar predicción"""
    processed = preprocess_image(image)
    predictions = model.predict(processed, verbose=0)[0]
    return predictions

# Título y descripción
st.markdown('<p class="main-header">🍌 Detector de Enfermedades del Banano</p>', unsafe_allow_html=True)
st.markdown('<p class="sub-header">Sistema de IA para diagnóstico de enfermedades en plantas de banano</p>', unsafe_allow_html=True)

# Sidebar
with st.sidebar:
    st.image("https://img.icons8.com/color/96/000000/banana.png", width=80)
    st.markdown("### 📋 Información")
    st.markdown("""
    **Modelo:** MobileNetV2 + Transfer Learning
    
    **Precisión:** 100%
    
    **Clases detectadas:**
    - 🟢 Healthy (Sana)
    - 🔴 Fusarium Wilt
    - 🟠 Rhizome Root
    - 🟡 Natural Death Leaf
    """)
    
    st.markdown("---")
    st.markdown("### 👨‍💻 Autor")
    st.markdown("**Erick R. Flores Zambrano**")
    st.markdown("[GitHub](https://github.com/erick007bon)")
    
    st.markdown("---")
    st.markdown("### 📊 Dataset")
    st.markdown("44,000 imágenes de Kaggle")

# Contenido principal
col1, col2 = st.columns([1, 1])

with col1:
    st.markdown("### 📤 Cargar Imagen")
    
    uploaded_file = st.file_uploader(
        "Sube una foto de la hoja de banano",
        type=['jpg', 'jpeg', 'png'],
        help="Formatos soportados: JPG, JPEG, PNG"
    )
    
    if uploaded_file is not None:
        image = Image.open(uploaded_file).convert('RGB')
        st.image(image, caption="📷 Imagen cargada", use_container_width=True)

with col2:
    st.markdown("### 🎯 Diagnóstico")
    
    if uploaded_file is not None:
        with st.spinner("🔍 Analizando imagen..."):
            try:
                model = load_model()
                predictions = predict(model, image)
                
                predicted_class = CLASSES[np.argmax(predictions)]
                confidence = np.max(predictions) * 100
                info = DISEASE_INFO[predicted_class]
                
                # Mostrar resultado
                if predicted_class == 'healthy':
                    st.success(f"### {info['nombre']}")
                else:
                    st.error(f"### {info['nombre']}")
                
                st.metric("Confianza", f"{confidence:.1f}%")
                
                st.markdown("---")
                st.markdown(f"**📝 Descripción:** {info['descripcion']}")
                
                st.markdown("**🔍 Síntomas:**")
                for s in info['sintomas']:
                    st.markdown(f"- {s}")
                
                st.markdown(f"**💊 Recomendación:** {info['recomendacion']}")
                st.markdown(f"**⚠️ Severidad:** {info['severidad']}")
                
                # Gráfico de probabilidades
                st.markdown("---")
                st.markdown("### 📊 Probabilidades por Clase")
                
                for i, (cls, prob) in enumerate(zip(CLASSES, predictions)):
                    color = "#4CAF50" if cls == 'healthy' else "#f44336"
                    st.progress(float(prob), text=f"{cls.replace('_', ' ').title()}: {prob*100:.1f}%")
                    
            except Exception as e:
                st.error(f"Error al cargar el modelo: {str(e)}")
                st.info("Asegúrate de que el archivo 'banana_disease_model.keras' esté en la carpeta correcta.")
    else:
        st.info("👆 Sube una imagen para obtener el diagnóstico")
        
        # Ejemplo de uso
        st.markdown("### 📖 Cómo usar:")
        st.markdown("""
        1. Toma una foto clara de la hoja de banano
        2. Sube la imagen usando el botón de arriba
        3. Espera el análisis (1-2 segundos)
        4. Revisa el diagnóstico y recomendaciones
        """)

# Footer
st.markdown("---")
st.markdown("""
<div style='text-align: center; color: #666;'>
    <p>🍌 Detector de Enfermedades del Banano | Deep Learning con TensorFlow</p>
    <p>Universidad Técnica de Manabí | 2026</p>
</div>
""", unsafe_allow_html=True)
