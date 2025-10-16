"""
Seed data for badges and polls
Run this script to populate the database with initial data
"""
import sys
from pathlib import Path

# Add backend directory to Python path
backend_dir = Path(__file__).parent
sys.path.insert(0, str(backend_dir))

from sqlalchemy.orm import Session
from app.core.database import SessionLocal
from app.models.badge import Badge
from app.models.poll import Poll, PollOption
from datetime import datetime, timedelta
import uuid


def seed_badges(db: Session):
    """Create initial badges"""
    badges_data = [
        {
            "name": "Early Adopter",
            "description": "One of the first members to join the community",
            "icon": "Sparkles",
            "color": "from-indigo-500 to-purple-500",
            "criteria": "Join during the first month of launch"
        },
        {
            "name": "Event Organizer",
            "description": "Organized a community event",
            "icon": "Calendar",
            "color": "from-purple-500 to-pink-500",
            "criteria": "Successfully organize at least one community event"
        },
        {
            "name": "Community Leader",
            "description": "Active contributor and mentor",
            "icon": "Users",
            "color": "from-pink-500 to-red-500",
            "criteria": "Help 10+ members and contribute regularly"
        },
        {
            "name": "AI Enthusiast",
            "description": "Attended 5+ AI-related events",
            "icon": "Zap",
            "color": "from-yellow-500 to-orange-500",
            "criteria": "Participate in at least 5 AI events"
        },
        {
            "name": "Top Contributor",
            "description": "Made significant contributions to projects",
            "icon": "Award",
            "color": "from-green-500 to-teal-500",
            "criteria": "Contribute to 3+ community projects"
        },
        {
            "name": "Networking Pro",
            "description": "Connected with 50+ community members",
            "icon": "Network",
            "color": "from-blue-500 to-cyan-500",
            "criteria": "Build connections with 50 or more members"
        },
        {
            "name": "Workshop Master",
            "description": "Led a technical workshop",
            "icon": "BookOpen",
            "color": "from-violet-500 to-purple-500",
            "criteria": "Lead at least one technical workshop"
        },
        {
            "name": "Problem Solver",
            "description": "Helped solve complex technical challenges",
            "icon": "Lightbulb",
            "color": "from-amber-500 to-yellow-500",
            "criteria": "Solve 5+ technical challenges"
        }
    ]
    
    print("🎖️  Seeding badges...")
    for badge_data in badges_data:
        # Check if badge already exists
        existing = db.query(Badge).filter(Badge.name == badge_data["name"]).first()
        if not existing:
            badge = Badge(**badge_data)
            db.add(badge)
            print(f"   ✓ Created badge: {badge_data['name']}")
        else:
            print(f"   ⊘ Badge already exists: {badge_data['name']}")
    
    db.commit()
    print("✅ Badges seeded successfully!\n")


def seed_polls(db: Session):
    """Create sample polls"""
    # Get a user ID (first user in the database)
    from app.models.user import User
    user = db.query(User).first()
    
    if not user:
        print("⚠️  No users found. Skipping polls seeding.")
        return
    
    polls_data = [
        {
            "title": "Quel sujet pour le prochain workshop?",
            "description": "Votez pour le sujet qui vous intéresse le plus!",
            "created_by": user.id,
            "closes_at": datetime.utcnow() + timedelta(days=7),
            "options": [
                "Machine Learning Basics",
                "Deep Learning avec PyTorch",
                "Natural Language Processing",
                "Computer Vision"
            ]
        },
        {
            "title": "Meilleur jour pour les meetups?",
            "description": "Aidez-nous à choisir le meilleur jour de la semaine",
            "created_by": user.id,
            "closes_at": datetime.utcnow() + timedelta(days=5),
            "options": [
                "Lundi soir",
                "Mercredi soir",
                "Vendredi soir",
                "Samedi après-midi"
            ]
        },
        {
            "title": "Format préféré pour les événements?",
            "description": "Préférez-vous les événements en ligne ou en présentiel?",
            "created_by": user.id,
            "closes_at": datetime.utcnow() + timedelta(days=10),
            "options": [
                "100% En ligne",
                "100% En présentiel",
                "Hybride (les deux)",
                "Ça dépend du sujet"
            ]
        }
    ]
    
    print("📊 Seeding polls...")
    for poll_data in polls_data:
        # Check if poll already exists
        existing = db.query(Poll).filter(Poll.title == poll_data["title"]).first()
        if not existing:
            options_text = poll_data.pop("options")
            poll = Poll(**poll_data)
            db.add(poll)
            db.flush()  # Get poll ID
            
            # Add options
            for option_text in options_text:
                option = PollOption(
                    poll_id=poll.id,
                    option_text=option_text,
                    votes_count=0
                )
                db.add(option)
            
            print(f"   ✓ Created poll: {poll_data['title']}")
        else:
            print(f"   ⊘ Poll already exists: {poll_data['title']}")
    
    db.commit()
    print("✅ Polls seeded successfully!\n")


def main():
    """Run all seed functions"""
    print("\n" + "="*60)
    print("🌱 Seeding database with initial data...")
    print("="*60 + "\n")
    
    db = SessionLocal()
    try:
        seed_badges(db)
        seed_polls(db)
        print("="*60)
        print("🎉 All data seeded successfully!")
        print("="*60 + "\n")
    except Exception as e:
        print(f"\n❌ Error seeding data: {e}")
        db.rollback()
    finally:
        db.close()


if __name__ == "__main__":
    main()
