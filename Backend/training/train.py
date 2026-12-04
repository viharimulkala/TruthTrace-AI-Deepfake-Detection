import torch
import torch.nn as nn
import torch.optim as optim
from torchvision import datasets, transforms
from torch.utils.data import DataLoader
import timm

# Dataset Path
DATASET_PATH = r"C:\Users\Administrator\OneDrive\Desktop\Miniproject\Dataset"

# Settings
BATCH_SIZE = 4
EPOCHS = 15
IMAGE_SIZE = 128

# Device
device = torch.device("cpu")

print("Using Device:", device)

# Transforms
transform = transforms.Compose([
    transforms.Resize((IMAGE_SIZE, IMAGE_SIZE)),
    transforms.ToTensor(),
    transforms.Normalize(
        [0.485, 0.456, 0.406],
        [0.229, 0.224, 0.225]
    )
])

# Dataset
train_dataset = datasets.ImageFolder(
    root=DATASET_PATH,
    transform=transform
)

print("Classes:", train_dataset.classes)
print("Class Mapping:", train_dataset.class_to_idx)
print("Total Images:", len(train_dataset))

# DataLoader
train_loader = DataLoader(
    train_dataset,
    batch_size=BATCH_SIZE,
    shuffle=True,
    num_workers=0
)

# Model
model = timm.create_model(
    "mobilenetv3_small_100",
    pretrained=False,
    num_classes=2
)

model = model.to(device)

# Loss
criterion = nn.CrossEntropyLoss()

# Optimizer
optimizer = optim.Adam(
    model.parameters(),
    lr=0.0001
)

print("\nTraining Started...\n")

for epoch in range(EPOCHS):

    model.train()

    running_loss = 0.0
    correct = 0
    total = 0

    for batch_idx, (images, labels) in enumerate(train_loader):

        images = images.to(device)
        labels = labels.to(device)

        optimizer.zero_grad()

        outputs = model(images)

        loss = criterion(outputs, labels)

        loss.backward()

        optimizer.step()

        running_loss += loss.item()

        _, predicted = torch.max(outputs, 1)

        total += labels.size(0)
        correct += (predicted == labels).sum().item()

        if batch_idx % 20 == 0:
            accuracy = 100 * correct / total if total > 0 else 0

            print(
                f"Epoch {epoch+1}/{EPOCHS} | "
                f"Batch {batch_idx}/{len(train_loader)} | "
                f"Loss: {loss.item():.4f} | "
                f"Accuracy: {accuracy:.2f}%"
            )

    epoch_accuracy = 100 * correct / total

    print(
        f"\nEpoch {epoch+1} Complete"
        f"\nLoss: {running_loss:.4f}"
        f"\nAccuracy: {epoch_accuracy:.2f}%\n"
    )

# Save Model
torch.save(
    model.state_dict(),
    "fake_detector.pth"
)

print("Training Completed Successfully!")
print("Model Saved As fake_detector.pth")