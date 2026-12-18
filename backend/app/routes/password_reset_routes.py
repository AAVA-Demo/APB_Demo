"""Password Reset Routes

Defines routes for password reset functionality.
"""

from flask import Blueprint
from app.controllers.password_reset_controller import PasswordResetController

# Create blueprint
password_reset_bp = Blueprint('password_reset', __name__)

# Initialize controller
controller = PasswordResetController()

# Routes
@password_reset_bp.route('/request', methods=['POST'])
def request_reset():
    """POST /api/v1/auth/password-reset/request"""
    return controller.request_reset()

@password_reset_bp.route('/verify', methods=['GET'])
def verify_token():
    """GET /api/v1/auth/password-reset/verify"""
    return controller.verify_token()

@password_reset_bp.route('/complete', methods=['POST'])
def complete_reset():
    """POST /api/v1/auth/password-reset/complete"""
    return controller.complete_reset()