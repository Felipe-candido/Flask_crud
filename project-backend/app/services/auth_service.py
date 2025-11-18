from app.models.users import User 
from werkzeug.security import check_password_hash
from flask_jwt_extended import create_access_token
from werkzeug.security import generate_password_hash
from app import db

class AuthService():
    
    ## LOGIN
    def login(self, email, senha):
        user = User.query.filter_by(email=email).first()

        if not user or not check_password_hash(user.password_hash, senha):
            return {"success": False, "Error": "Credenciais inválidas"}
        
        token = create_access_token(identity={user.id})

        return{
            "success": True,
            "token": token,
            "user": {
                "id": user.id,
                "email": user.email,
                "role": user.role,
            } 
        }
    
    
    def register(self, email, senha, nome, role):
        # VERIFICA SE JA EXISTE USUARIO
        existing_user = User.query.filter_by(email=email).first()
        if existing_user:
            return {"success": False, "Error": "Email ja cadastrado"}
        
        # CRIA A INSTANCIA
        new_user = User(
            email=email, 
            password_hash = generate_password_hash(senha), 
            name=nome,
            role=role)
        
        # SALVA NO BANCO 
        try:
            db.session.add(new_user)
            db.session.commit()
            return {"success": True, "Mensagem": "Usuário cadastrado com sucesso"}
        
        except Exception as e:
            db.session.rollback()
            return {"success": False, "Erro": str(e)}

        
