import pandas as pd
import random
import os
from datetime import datetime, timedelta

# ------------------- Utilities -------------------
def random_date():
    """Random datetime within last 30 days."""
    today = datetime.now()
    start = today - timedelta(days=30)
    random_days = random.randint(0, 30)
    dt = start + timedelta(days=random_days,
                           hours=random.randint(0,23),
                           minutes=random.randint(0,59))
    return dt.isoformat(timespec="seconds")

def add_spike(base, spike_prob=0.3, spike_range=(20, 100)):
    """Random spike added to a base value."""
    if random.random() < spike_prob:
        return base + random.randint(*spike_range)
    return base

# ------------------- Constants -------------------
districts = [
    "Kamrup", "Dibrugarh", "Jorhat", "Barpeta", "Cachar", "Sonitpur",
    "East Khasi Hills", "West Khasi Hills", "Ri-Bhoi", "Shillong",
    "Imphal East", "Imphal West", "Aizawl", "Kohima", "Mokokchung"
]
hotspots = ["Kamrup", "Dibrugarh"]  # districts with more spikes
genders = ["Male", "Female", "Other"]
report_sources = ["ASHA Worker", "Clinic", "Hospital"]
outcomes = ["Recovered", "Hospitalized", "Deceased"]
disease_symptoms = {
    "Cholera": ["Severe dehydration", "Watery diarrhea", "Vomiting", "Muscle cramps"],
    "Typhoid": ["Fever", "Abdominal pain", "Headache", "Weakness"],
    "Hepatitis A": ["Jaundice", "Fatigue", "Nausea", "Dark urine"],
    "Diarrhea": ["Loose stools", "Stomach cramps", "Dehydration"],
    "Dysentery": ["Bloody diarrhea", "Fever", "Abdominal pain"]
}
medicines = ["ORS", "Antibiotics", "Paracetamol", "Probiotics", "Electrolyte Powder", "Anti-diarrheal"]
medicine_disease_map = {
    "ORS": "Diarrhea",
    "Antibiotics": "Typhoid",
    "Paracetamol": "Fever",
    "Probiotics": "Dysentery",
    "Electrolyte Powder": "Cholera",
    "Anti-diarrheal": "Diarrhea"
}
social_templates = [
    "People in {district} complaining about dirty water and cases of {disease}.",
    "Hospitals in {district} are seeing more patients with {disease}.",
    "Is the water safe in {district}? Many have symptoms like {symptom}.",
    "Awareness camp in {district} about preventing {disease}.",
    "Shortage of {medicine} reported in {district} pharmacies.",
    "Rumors spreading on WhatsApp in {district} about unsafe drinking water."
]
pharmacy_types = ["Rural", "Urban", "Govt", "Private"]
sentiments = ["Positive", "Neutral", "Negative"]
reaches = ["Low", "Medium", "High"]

# ------------------- Hospital Data -------------------
hospital_data = []
for i in range(1500):
    district = random.choice(districts)
    disease = random.choice(list(disease_symptoms.keys()))
    symptom = random.choice(disease_symptoms[disease])
    severity = random.choice(["Low", "Medium", "High"])
    
    # Add spikes for hotspot districts
    if district in hotspots:
        if random.random() < 0.4:
            severity = random.choices(["Medium","High"], weights=[0.4,0.6])[0]

    hospital_data.append({
        "patientId": f"P{i+1:04d}",
        "district": district,
        "hospitalId": f"H{random.randint(100,999)}",
        "doctorId": f"D{random.randint(1000,9999)}",
        "age": random.randint(1,90),
        "gender": random.choice(genders),
        "symptoms": symptom,
        "diagnosis": disease,
        "severity": severity,
        "reportedBy": random.choice(report_sources),
        "outcome": random.choice(outcomes),
        "visitDate": random_date()
    })

# ------------------- Pharma Sales Data -------------------
pharma_data = []
for i in range(1200):
    district = random.choice(districts)
    medicine = random.choice(medicines)
    qty = random.randint(1,50)
    if district in hotspots:
        qty = add_spike(qty, spike_prob=0.3, spike_range=(20,100))
    pharma_data.append({
        "pharmacyId": f"PH{random.randint(100,999)}",
        "district": district,
        "medicine": medicine,
        "diagnosis": medicine_disease_map[medicine],
        "qtySold": qty,
        "price": round(random.uniform(10,500),2),
        "pharmacyType": random.choice(pharmacy_types),
        "saleDate": random_date()
    })

# ------------------- Social Media Data -------------------
social_data = []
for i in range(800):
    district = random.choice(districts)
    disease = random.choice(list(disease_symptoms.keys()))
    symptom = random.choice(disease_symptoms[disease])
    medicine = random.choice(medicines)
    template = random.choice(social_templates)

    # Spikes in social posts for hotspots
    if district in hotspots and random.random() < 0.4:
        template = "🚨 Outbreak alert! Many people in {district} suffering from {disease} showing {symptom}!"

    content = template.format(district=district, disease=disease, symptom=symptom, medicine=medicine)

    social_data.append({
        "postId": f"S{i+1:04d}",
        "district": district,
        "platform": random.choice(["Twitter","Facebook","News","Whatsapp","Forum"]),
        "content": content,
        "sentiment": random.choice(sentiments),
        "reach": random.choice(reaches),
        "timeStamp": random_date()
    })

# ------------------- Save CSV -------------------
if not os.path.exists("test_data"):
    os.makedirs("test_data")

pd.DataFrame(hospital_data).to_csv("test_data/Hospital_Test.csv", index=False)
pd.DataFrame(pharma_data).to_csv("test_data/Pharma_Sales_Test.csv", index=False)
pd.DataFrame(social_data).to_csv("test_data/Social_Posts_Test.csv", index=False)

print("Test Data Generated: Hospital_Test.csv, Pharma_Sales_Test.csv, Social_Posts_Test.csv")