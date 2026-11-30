
import tensorflow as tf

model_paths = {
    "EfficientNet-B0": "models/efficientnetb0.keras",
    "EfficientNet-B0 + GLCM": "models/efficientnetb0+glcm.keras",
}

for name, path in model_paths.items():
    print("\n" + "=" * 50)
    print(name)
    print("=" * 50)

    model = tf.keras.models.load_model(
        path,
        compile=False
    )

    print("\nInput:")
    for item in model.inputs:
        print(item.name, item.shape)

    print("\nOutput:")
    print(model.output_shape)

    print("\nFirst 15 layers:")
    for layer in model.layers[:15]:
        print(layer.name, layer.__class__.__name__)

for model_name, path in model_paths.items():
    print("\n" + "=" * 50)
    print(f"PREPROCESSING CHECK: {model_name}")
    print("=" * 50)

    model = tf.keras.models.load_model(path, compile=False)

    augmentation = model.get_layer("augmentation")

    print("\nAugmentation layers:")
    for layer in augmentation.layers:
        print(layer.name, layer.__class__.__name__)

    backbone = model.get_layer("efficientnetb0")

    print("\nEfficientNet internal layers:")
    for layer in backbone.layers[:15]:
        print(layer.name, layer.__class__.__name__)