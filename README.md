Step run the website : 
1. Run the backend 
> cd /d D:\finalproject_comvis\backend
> py -3.12 -m venv venv
> venv\Scripts\activate
> python -m uvicorn app.main:app --reload --port 8000
> buka di web http://127.0.0.1:8000 (untuk memeriksa apakah backend sudah benar-benar jalan)

test backend : http://127.0.0.1:8000/docs
2. Run the front end
> npm run dev


==================================================
EfficientNet-B0
==================================================
Input:
image (None, 224, 224, 3)

Output:
(None, 13)

First 15 layers:
image InputLayer
augmentation Sequential
efficientnetb0 Functional
dropout Dropout
dense Dense

==================================================
EfficientNet-B0 + GLCM
==================================================

Input:
image (None, 224, 224, 3)
glcm (None, 24)

Output:
(None, 13)

First 15 layers:
image InputLayer
glcm InputLayer
augmentation Sequential
dense Dense
efficientnetb0 Functional
batch_normalization BatchNormalization
concatenate Concatenate
dropout Dropout
dense_1 Dense

==================================================
PREPROCESSING CHECK: EfficientNet-B0
==================================================

Augmentation layers:
random_flip RandomFlip
random_rotation RandomRotation

EfficientNet internal layers:
input_layer_1 InputLayer
rescaling Rescaling
normalization Normalization
rescaling_1 Rescaling
stem_conv_pad ZeroPadding2D
stem_conv Conv2D
stem_bn BatchNormalization
stem_activation Activation
block1a_dwconv DepthwiseConv2D
block1a_bn BatchNormalization
block1a_activation Activation
block1a_se_squeeze GlobalAveragePooling2D
block1a_se_reshape Reshape
block1a_se_reduce Conv2D
block1a_se_expand Conv2D

==================================================
PREPROCESSING CHECK: EfficientNet-B0 + GLCM
==================================================

Augmentation layers:
random_flip RandomFlip
random_rotation RandomRotation

EfficientNet internal layers:
input_layer_1 InputLayer
rescaling Rescaling
normalization Normalization
rescaling_1 Rescaling
stem_conv_pad ZeroPadding2D
stem_conv Conv2D
stem_bn BatchNormalization
stem_activation Activation
block1a_dwconv DepthwiseConv2D
block1a_bn BatchNormalization
block1a_activation Activation
block1a_se_squeeze GlobalAveragePooling2D
block1a_se_reshape Reshape
block1a_se_reduce Conv2D
block1a_se_expand Conv2D

=== BUNDLE BERHASIL DIBACA ===
Keys: dict_keys(['scaler', 'class_names', 'config', 'glcm_levels'])
Class names: ['battery', 'biological', 'cardboard', 'clothes', 'diapers', 'egg_packaging', 'foil', 'glass', 'metal', 'paper', 'plastic', 'shoes', 'textile_trash']
GLCM levels: 32
Scaler: <class 'sklearn.preprocessing._data.StandardScaler'>

=== SCALER INFORMATION ===
Mean: [3.20526272 5.56639709 3.59213906 5.48418294 0.72524154 0.98525166
 0.7666864  0.98181913 0.77612255 0.73295358 0.77021838 0.7324885
 0.33959249 0.32964983 0.33746361 0.32943402 0.95241131 0.92126762
 0.94829681 0.92158006 0.1442672  0.13816381 0.14280982 0.13812861]
Scale: [2.90242115 4.73549067 3.24887492 4.65200529 0.44479315 0.54151144
 0.45653433 0.54109011 0.12201841 0.12719742 0.12138205 0.12788096
 0.17012979 0.17174048 0.17008272 0.17205185 0.04720955 0.06711983
 0.04777252 0.06697004 0.14869503 0.1478398  0.14863442 0.14803415]

=== GLCM CONFIGURATION ===
Image size: 224
GLCM properties: ['contrast', 'dissimilarity', 'homogeneity', 'energy', 'correlation', 'ASM']
GLCM angles: [0.0, 0.7853981633974483, 1.5707963267948966, 2.356194490192345]