from flask import Blueprint, request, jsonify
from app.services.auth_service import AuthService

auth_bp = Blueprint('auth', __name__)
auth_service = AuthService()

## LOGIN CONTROLLER
@auth_bp.route('/login', methods=["POST"])
def login():
    data = request.get_json()
    if not data:
        return jsonify({"msg": "Sem dados"}), 400
    
    email = data.get("email")
    senha = data.get("senha")

    result = auth_service.login(email, senha)

    if result['success']:
        return jsonify(result), 200
    
    return jsonify(result), 401


## REGISTER CONTROLLER
@auth_bp.route('/register', methods=['POST'])
def register():
    data = request.get_json()
    if not data:
        return jsonify({"mensagem": "Dados incompletos"}), 400
    
    email = data.get("email")
    senha = data.get("senha")
    nome = data.get("nome")
    role = data.get("role", "parent")

    result = auth_service.register(email, senha, nome, role)

    if result["success"]:
        return jsonify(result), 201
    
    return jsonify({"msg": result['error']}), 400
