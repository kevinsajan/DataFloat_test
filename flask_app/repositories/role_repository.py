from models.role import Role

def get_role_by_name(role_name):
    return Role.query.filter_by(role_name=role_name).first()

def create_role(role):
    from db_setup import db
    db.session.add(role)
    db.session.commit()

