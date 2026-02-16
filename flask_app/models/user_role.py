from db_setup import db

class UserRole(db.Model):
    __tablename__ = 'user_roles'
    username = db.Column(db.String, db.ForeignKey('users.username'), primary_key=True)
    role_id = db.Column(db.Integer, db.ForeignKey('roles.role_id'), primary_key=True)

