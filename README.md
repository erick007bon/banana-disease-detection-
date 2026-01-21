# 🍌 BananaAI - Detección de Enfermedades del Banano con Deep Learning

<div align="center">

![Banana Disease Detection](https://img.shields.io/badge/Deep%20Learning-TensorFlow-orange?style=for-the-badge&logo=tensorflow)
![Accuracy](https://img.shields.io/badge/Accuracy-100%25-brightgreen?style=for-the-badge)
![Python](https://img.shields.io/badge/Python-3.10+-blue?style=for-the-badge&logo=python)
![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)

**Sistema de Inteligencia Artificial para detectar enfermedades en plantas de banano usando Redes Neuronales Convolucionales (CNN)**

[🌐 Demo en Vivo](https://webapp-pro.vercel.app) | [📊 Dataset](https://www.kaggle.com/datasets/shuvokumarbasak4004/banana-tree-disease-detection-new-and-update-dataset) | [📄 Documentación](#-documentación)

</div>

---

## 📋 Tabla de Contenidos

- [🎯 Descripción](#-descripción)
- [✨ Características](#-características)
- [🧠 Modelo de IA](#-modelo-de-ia)
- [📊 Resultados](#-resultados)
- [🗂️ Estructura del Proyecto](#️-estructura-del-proyecto)
- [🚀 Instalación](#-instalación)
- [💻 Uso](#-uso)
- [🌐 Web App](#-web-app)
- [📚 Dataset](#-dataset)
- [🔬 Metodología](#-metodología)
- [📈 Métricas](#-métricas)
- [🤝 Contribución](#-contribución)
- [📄 Licencia](#-licencia)
- [📖 Citar este trabajo](#-citar-este-trabajo)
- [👤 Autor](#-autor)

---

## 🎯 Descripción

**BananaAI** es un sistema de Inteligencia Artificial que utiliza **Deep Learning** para detectar enfermedades en plantas de banano a partir de imágenes. El proyecto está diseñado para ayudar a agricultores ecuatorianos (y del mundo) a identificar enfermedades de forma temprana, protegiendo sus cultivos y reduciendo pérdidas económicas.

### ¿Por qué es importante?

- 🇪🇨 **Ecuador es el mayor exportador de banano del mundo**
- 🦠 Las enfermedades pueden devastar plantaciones enteras
- ⏰ La detección temprana es crucial para el tratamiento
- 📱 Los agricultores necesitan herramientas accesibles

---

## ✨ Características

| Característica | Descripción |
|----------------|-------------|
| 🎯 **100% Precisión** | El modelo clasifica correctamente todas las imágenes de validación |
| 🖼️ **44,000 Imágenes** | Entrenado con un dataset extenso y balanceado |
| 🔬 **4 Clases** | Detecta: Healthy, Fusarium Wilt, Rhizome Root, Natural Death |
| ⚡ **Análisis Instantáneo** | Predicción en menos de 1 segundo |
| 📱 **Web App** | Interfaz web para subir imágenes y obtener diagnósticos |
| 💊 **Recomendaciones** | Incluye síntomas, severidad y tratamiento sugerido |

---

## 🧠 Modelo de IA

### Arquitectura

```
Input (224×224×3)
    ↓
MobileNetV2 (Transfer Learning - ImageNet)
    ↓
Global Average Pooling 2D
    ↓
BatchNormalization
    ↓
Dense (256, ReLU) + Dropout (0.5)
    ↓
Dense (128, ReLU) + Dropout (0.3)
    ↓
Dense (4, Softmax) → Output
```

### Tecnologías Utilizadas

- **TensorFlow 2.15** - Framework de Deep Learning
- **Keras** - API de alto nivel
- **MobileNetV2** - Modelo base pre-entrenado
- **Transfer Learning** - Reutilización de conocimiento de ImageNet
- **Data Augmentation** - Rotación, zoom, flip para mejor generalización

---

## 📊 Resultados

### Métricas de Rendimiento

| Métrica | Valor |
|---------|-------|
| **Accuracy** | 100.00% |
| **Precision** | 1.0000 |
| **Recall** | 1.0000 |
| **F1-Score** | 1.0000 |

### Matriz de Confusión

<div align="center">
<img src="confusion_matrix.png" alt="Confusion Matrix" width="500"/>
</div>

### Curvas de Aprendizaje

<div align="center">
<img src="training_history.png" alt="Training History" width="600"/>
</div>

---

## 🗂️ Estructura del Proyecto

```
banana-disease-detection/
├── 📁 notebooks/
│   └── Banana_Disease_Detection_COMPLETO.ipynb  # Notebook de entrenamiento
├── 📁 webapp/
│   ├── app.py                    # Streamlit app (simple)
│   ├── banana_disease_model.keras
│   └── requirements.txt
├── 📁 webapp-pro/
│   ├── 📁 src/app/
│   │   ├── page.tsx             # Landing page
│   │   ├── predict/page.tsx     # Página de predicción
│   │   └── globals.css          # Estilos
│   └── 📁 public/
│       ├── training_history.png
│       └── confusion_matrix.png
├── banana_disease_model.keras    # Modelo entrenado
├── banana_model.tflite           # Modelo para móvil
├── model_info.json               # Metadata del modelo
├── confusion_matrix.png          # Visualización
├── training_history.png          # Gráficos de entrenamiento
├── predictions_sample.png        # Ejemplos de predicciones
├── LICENSE                       # Licencia MIT
├── CITATION.cff                  # Archivo de citación
└── README.md                     # Este archivo
```

---

## 🚀 Instalación

### Requisitos Previos

- Python 3.10 o superior
- pip (gestor de paquetes)
- GPU (opcional, pero recomendado para entrenamiento)

### Clonar Repositorio

```bash
git clone https://github.com/erick007bon/banana-disease-detection.git
cd banana-disease-detection
```

### Instalar Dependencias

```bash
pip install tensorflow keras numpy matplotlib pillow scikit-learn
```

### Para la Web App (Streamlit)

```bash
cd webapp
pip install -r requirements.txt
streamlit run app.py
```

### Para la Web App Pro (Next.js)

```bash
cd webapp-pro
npm install
npm run dev
```

---

## 💻 Uso

### Usando el Notebook (Google Colab)

1. Abre `notebooks/Banana_Disease_Detection_COMPLETO.ipynb` en Google Colab
2. Activa GPU: Runtime → Change runtime type → T4 GPU
3. Ejecuta todas las celdas

### Usando el Modelo Pre-entrenado

```python
import tensorflow as tf
from PIL import Image
import numpy as np

# Cargar modelo
model = tf.keras.models.load_model('banana_disease_model.keras')

# Clases
classes = ['fusarium_wilt', 'healthy', 'natural_death_leaf', 'rhizome_root']

# Predecir
def predict_image(image_path):
    img = Image.open(image_path).resize((224, 224))
    img_array = np.array(img) / 255.0
    img_array = np.expand_dims(img_array, axis=0)
    
    predictions = model.predict(img_array)[0]
    predicted_class = classes[np.argmax(predictions)]
    confidence = np.max(predictions) * 100
    
    return predicted_class, confidence

# Ejemplo
result, conf = predict_image('mi_hoja.jpg')
print(f"Diagnóstico: {result} ({conf:.1f}%)")
```

---

## 🌐 Web App

### Demo en Vivo

🔗 **https://webapp-pro.vercel.app**

### Funcionalidades

- 📤 Subir imagen (drag & drop)
- 🧠 Visualización de red neuronal procesando
- 📊 Resultado con % de confianza
- 💊 Descripción, síntomas y recomendaciones
- 📈 Gráfico de probabilidades por clase

---

## 📚 Dataset

> ⚠️ **IMPORTANTE**: El dataset utilizado NO es propiedad del autor de este repositorio.

### Información del Dataset

| Campo | Valor |
|-------|-------|
| **Nombre** | Banana Tree Disease Detection (New and Updated) |
| **Autor** | Shuvo Kumar Basak |
| **Fuente** | [Kaggle](https://www.kaggle.com/datasets/shuvokumarbasak4004/banana-tree-disease-detection-new-and-update-dataset) |
| **Total Imágenes** | 44,000 |
| **Clases** | 4 (balanceadas) |
| **Por Clase** | 11,000 imágenes |

### Clases del Dataset

| Clase | Descripción | Imágenes |
|-------|-------------|----------|
| `healthy` | Planta sana | 11,000 |
| `fusarium_wilt` | Mal de Panamá | 11,000 |
| `rhizome_root` | Problema de raíz | 11,000 |
| `natural_death_leaf` | Muerte natural | 11,000 |

### Citar el Dataset

Si utilizas este dataset, por favor cita al autor original:

```
Basak, S. K. (2024). Banana Tree Disease Detection - New and Updated Dataset. 
Kaggle. https://www.kaggle.com/datasets/shuvokumarbasak4004/banana-tree-disease-detection-new-and-update-dataset
```

---

## 🔬 Metodología

### 1. Preprocesamiento

- Redimensionamiento a 224×224 píxeles
- Normalización [0, 1]
- División 80% train / 20% validation

### 2. Data Augmentation

```python
ImageDataGenerator(
    rotation_range=40,
    width_shift_range=0.2,
    height_shift_range=0.2,
    shear_range=0.2,
    zoom_range=0.2,
    horizontal_flip=True,
    vertical_flip=True
)
```

### 3. Transfer Learning

- Base: MobileNetV2 (pre-entrenado en ImageNet)
- Capas congeladas (trainable=False)
- Capas personalizadas para clasificación

### 4. Entrenamiento

- Optimizer: Adam (lr=0.001)
- Loss: Categorical Crossentropy
- Épocas: 10
- Batch Size: 32
- Callbacks: EarlyStopping, ModelCheckpoint, ReduceLROnPlateau

---

## 📈 Métricas

### Reporte de Clasificación

```
                      precision    recall  f1-score   support

       fusarium_wilt     1.0000    1.0000    1.0000      2200
             healthy     1.0000    1.0000    1.0000      2200
  natural_death_leaf     1.0000    1.0000    1.0000      2200
        rhizome_root     1.0000    1.0000    1.0000      2200

            accuracy                         1.0000      8800
           macro avg     1.0000    1.0000    1.0000      8800
        weighted avg     1.0000    1.0000    1.0000      8800
```

---

## 🤝 Contribución

Las contribuciones son bienvenidas. Por favor:

1. Haz un Fork del repositorio
2. Crea una rama (`git checkout -b feature/nueva-funcionalidad`)
3. Commit tus cambios (`git commit -m 'Agrega nueva funcionalidad'`)
4. Push a la rama (`git push origin feature/nueva-funcionalidad`)
5. Abre un Pull Request

---

## 📄 Licencia

Este proyecto está bajo la **Licencia MIT**. Ver el archivo [LICENSE](LICENSE) para más detalles.

### Resumen de la Licencia

- ✅ Uso comercial permitido
- ✅ Modificación permitida
- ✅ Distribución permitida
- ⚠️ **Atribución requerida** (debes citar al autor)
- ⚠️ El dataset tiene su propia licencia (ver Kaggle)

---

## 📖 Citar este Trabajo

Si utilizas este proyecto en tu investigación o trabajo, por favor cítalo:

### Formato BibTeX

```bibtex
@software{flores_bananaai_2026,
  author = {Flores Zambrano, Erick Reinaldo},
  title = {BananaAI: Banana Disease Detection using Deep Learning},
  year = {2026},
  url = {https://github.com/erick007bon/banana-disease-detection},
  version = {1.0.0}
}
```

### Formato APA

```
Flores Zambrano, E. R. (2026). BananaAI: Banana Disease Detection using Deep Learning 
(Version 1.0.0) [Computer software]. https://github.com/erick007bon/banana-disease-detection
```

---

## 👤 Autor

<div align="center">

**Erick Reinaldo Flores Zambrano**

Estudiante de Economía | Universidad Técnica de Manabí

[![GitHub](https://img.shields.io/badge/GitHub-erick007bon-181717?style=for-the-badge&logo=github)](https://github.com/erick007bon)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Erick%20Flores-0A66C2?style=for-the-badge&logo=linkedin)](https://linkedin.com)

🇪🇨 Ecuador | 2026

</div>

---

<div align="center">

### ⭐ Si este proyecto te fue útil, ¡dale una estrella!

</div>
