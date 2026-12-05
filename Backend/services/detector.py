
import torch
from torchvision import transforms
from PIL import Image
import timm
import os

# Limit CPU thread usage
torch.set_num_threads(1)
torch.set_num_interop_threads(1)

# Create model
model = timm.create_model(
    "mobilenetv3_small_100",
    pretrained=False,
    num_classes=2
)

# Model path
MODEL_PATH = os.path.join(
    os.path.dirname(os.path.dirname(__file__)),
    "training",
    "fake_detector.pth"
)

print("Loading Model From:")
print(MODEL_PATH)

# Load trained model
model.load_state_dict(
    torch.load(
        MODEL_PATH,
        map_location=torch.device("cpu")
    )
)

model.eval()

print("Model Loaded Successfully!")

# Image transformation
transform = transforms.Compose([
    transforms.Resize((128, 128)),
    transforms.ToTensor(),
    transforms.Normalize(
        [0.485, 0.456, 0.406],
        [0.229, 0.224, 0.225]
    )
])


def detect_image(image_path):

    image = Image.open(image_path).convert("RGB")

    tensor = transform(image).unsqueeze(0)

    with torch.inference_mode():

        output = model(tensor)

        probabilities = torch.softmax(
            output,
            dim=1
        )

        confidence, prediction = torch.max(
            probabilities,
            1
        )

    print("\n========== PREDICTION ==========")
    print("Prediction Index:", prediction.item())
    print("Confidence:", confidence.item())
    print("Fake Probability:", probabilities[0][0].item())
    print("Real Probability:", probabilities[0][1].item())
    print("================================\n")

    label = "FAKE" if prediction.item() == 0 else "REAL"

    return {
        "prediction": label,
        "confidence": f"{confidence.item()*100:.2f}%"
    }
