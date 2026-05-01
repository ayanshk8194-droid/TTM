"""
Activity logging utility for tracking project actions
"""
from sqlalchemy.orm import Session
from models.models import ActivityLog
from uuid import uuid4
from datetime import datetime
import json

class ActivityLogger:
    """Utility class for logging project activities"""
    
    @staticmethod
    def log_activity(
        db: Session,
        user_id: str,
        project_id: str,
        action: str,
        entity_type: str,
        entity_id: str,
        changes: dict = None
    ):
        """
        Log an activity to the database
        
        Args:
            db: Database session
            user_id: ID of user performing the action
            project_id: ID of project (context)
            action: Action type (created, updated, deleted, moved, etc)
            entity_type: Type of entity (Task, Project, Member, etc)
            entity_id: ID of entity being affected
            changes: Dictionary of changes made
        """
        try:
            activity = ActivityLog(
                id=str(uuid4()),
                user_id=user_id,
                project_id=project_id,
                action=action,
                entity_type=entity_type,
                entity_id=entity_id,
                changes=changes or {},
                created_at=datetime.utcnow()
            )
            db.add(activity)
            db.commit()
            db.refresh(activity)
            return activity
        except Exception as e:
            print(f"Error logging activity: {e}")
            db.rollback()
            return None
    
    @staticmethod
    def log_task_created(db: Session, user_id: str, project_id: str, task_id: str, task_data: dict):
        """Log task creation"""
        return ActivityLogger.log_activity(
            db, user_id, project_id, 
            action="created",
            entity_type="Task",
            entity_id=task_id,
            changes={"task": task_data}
        )
    
    @staticmethod
    def log_task_updated(db: Session, user_id: str, project_id: str, task_id: str, changes: dict):
        """Log task update"""
        return ActivityLogger.log_activity(
            db, user_id, project_id,
            action="updated",
            entity_type="Task",
            entity_id=task_id,
            changes=changes
        )
    
    @staticmethod
    def log_task_status_changed(db: Session, user_id: str, project_id: str, task_id: str, old_status: str, new_status: str):
        """Log task status change"""
        return ActivityLogger.log_activity(
            db, user_id, project_id,
            action="status_changed",
            entity_type="Task",
            entity_id=task_id,
            changes={"old_status": old_status, "new_status": new_status}
        )
    
    @staticmethod
    def log_task_deleted(db: Session, user_id: str, project_id: str, task_id: str):
        """Log task deletion"""
        return ActivityLogger.log_activity(
            db, user_id, project_id,
            action="deleted",
            entity_type="Task",
            entity_id=task_id
        )
    
    @staticmethod
    def log_member_added(db: Session, user_id: str, project_id: str, member_id: str, member_email: str):
        """Log member addition"""
        return ActivityLogger.log_activity(
            db, user_id, project_id,
            action="added",
            entity_type="ProjectMember",
            entity_id=member_id,
            changes={"email": member_email}
        )
    
    @staticmethod
    def log_member_removed(db: Session, user_id: str, project_id: str, member_id: str, member_email: str):
        """Log member removal"""
        return ActivityLogger.log_activity(
            db, user_id, project_id,
            action="removed",
            entity_type="ProjectMember",
            entity_id=member_id,
            changes={"email": member_email}
        )
