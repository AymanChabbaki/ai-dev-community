"""
Seed data for forms
Run this script to populate the database with sample forms
"""
import sys
from pathlib import Path

# Add backend directory to Python path
backend_dir = Path(__file__).parent
sys.path.insert(0, str(backend_dir))

from sqlalchemy.orm import Session
from app.core.database import SessionLocal
from app.models.form import Form
from app.models.user import User  # Import User model to ensure it's registered
from datetime import datetime, timedelta
import uuid
import json


def seed_forms(db: Session):
    """Create sample forms"""
    # Use a real user ID from the database
    real_user_id = uuid.UUID("a9e07b11-9818-4b4b-a75d-71463b652c5c")
    
    forms_data = [
        {
            "title": "Feedback Événement",
            "description": "Partagez votre expérience sur notre dernier événement",
            "closes_at": datetime.utcnow() + timedelta(days=7),
            "fields": [
                {
                    "id": "event_rating",
                    "type": "select",
                    "label": "Comment évaluez-vous l'événement?",
                    "required": True,
                    "options": ["Excellent", "Très bien", "Bien", "Moyen", "Décevant"]
                },
                {
                    "id": "favorite_part",
                    "type": "textarea",
                    "label": "Quelle partie avez-vous préféré?",
                    "required": True,
                    "placeholder": "Décrivez ce que vous avez le plus apprécié..."
                },
                {
                    "id": "improvements",
                    "type": "textarea",
                    "label": "Suggestions d'amélioration",
                    "required": False,
                    "placeholder": "Comment pourrions-nous améliorer nos événements?"
                },
                {
                    "id": "would_recommend",
                    "type": "select",
                    "label": "Recommanderiez-vous cet événement?",
                    "required": True,
                    "options": ["Certainement", "Probablement", "Peut-être", "Probablement pas", "Non"]
                }
            ],
            "settings": {
                "allow_multiple_submissions": False,
                "show_results": False
            }
        },
        {
            "title": "Inscription Workshop IA",
            "description": "Inscrivez-vous à notre prochain workshop sur l'Intelligence Artificielle",
            "closes_at": datetime.utcnow() + timedelta(days=14),
            "fields": [
                {
                    "id": "full_name",
                    "type": "text",
                    "label": "Nom complet",
                    "required": True,
                    "placeholder": "Jean Dupont"
                },
                {
                    "id": "email",
                    "type": "email",
                    "label": "Email",
                    "required": True,
                    "placeholder": "jean.dupont@email.com"
                },
                {
                    "id": "experience_level",
                    "type": "select",
                    "label": "Niveau d'expérience en IA",
                    "required": True,
                    "options": ["Débutant", "Intermédiaire", "Avancé", "Expert"]
                },
                {
                    "id": "topics_interest",
                    "type": "textarea",
                    "label": "Sujets d'intérêt",
                    "required": False,
                    "placeholder": "Quels sujets aimeriez-vous aborder?"
                },
                {
                    "id": "has_laptop",
                    "type": "select",
                    "label": "Apporterez-vous votre laptop?",
                    "required": True,
                    "options": ["Oui", "Non"]
                }
            ],
            "settings": {
                "allow_multiple_submissions": False,
                "send_confirmation_email": True
            }
        },
        {
            "title": "Proposition de Projet",
            "description": "Proposez un projet collaboratif pour la communauté",
            "closes_at": None,  # No expiration
            "fields": [
                {
                    "id": "project_name",
                    "type": "text",
                    "label": "Nom du projet",
                    "required": True,
                    "placeholder": "Nom de votre projet"
                },
                {
                    "id": "project_description",
                    "type": "textarea",
                    "label": "Description du projet",
                    "required": True,
                    "placeholder": "Décrivez votre projet en détail..."
                },
                {
                    "id": "tech_stack",
                    "type": "text",
                    "label": "Technologies utilisées",
                    "required": True,
                    "placeholder": "React, Python, TensorFlow, etc."
                },
                {
                    "id": "team_size",
                    "type": "select",
                    "label": "Taille d'équipe souhaitée",
                    "required": True,
                    "options": ["2-3 personnes", "4-5 personnes", "6-8 personnes", "Plus de 8"]
                },
                {
                    "id": "duration",
                    "type": "select",
                    "label": "Durée estimée",
                    "required": True,
                    "options": ["1-2 semaines", "1 mois", "2-3 mois", "Plus de 3 mois"]
                },
                {
                    "id": "github_link",
                    "type": "text",
                    "label": "Lien GitHub (optionnel)",
                    "required": False,
                    "placeholder": "https://github.com/..."
                }
            ],
            "settings": {
                "allow_multiple_submissions": True,
                "require_approval": True
            }
        }
    ]

    for form_data in forms_data:
        # Check if form already exists
        existing = db.query(Form).filter(Form.title == form_data["title"]).first()
        if existing:
            print(f"⏭️  Form '{form_data['title']}' already exists, skipping...")
            continue

        form = Form(
            id=uuid.uuid4(),
            title=form_data["title"],
            description=form_data["description"],
            created_by=real_user_id,  # Use real user ID
            closes_at=form_data["closes_at"],
            fields=form_data["fields"],
            settings=form_data["settings"]
        )
        db.add(form)
        print(f"✅ Created form: {form_data['title']}")

    db.commit()
    print("\n🎉 Forms seeded successfully!")


def main():
    db = SessionLocal()
    try:
        print("🌱 Seeding forms data...\n")
        seed_forms(db)
    except Exception as e:
        print(f"\n❌ Error: {e}")
        db.rollback()
    finally:
        db.close()


if __name__ == "__main__":
    main()
