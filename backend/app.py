"""Flask Application

Main application entry point for password reset service.
"""

import logging
import os
from flask import Flask, jsonify
from flask_cors import CORS
from backend.database import init_db, get_db
from backend.config.feature_flags import FeatureFlags

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


def create_app():
    """Create and configure Flask application.
    
    Returns:
        Flask: Configured Flask application
    """
    app = Flask(__name__)
    
    # Configuration
    app.config['SECRET_KEY'] = os.getenv('SECRET_KEY', 'dev-secret-key-change-in-production')
    app.config['JSON_SORT_KEYS'] = False
    
    # Enable CORS
    CORS(app, resources={r"/api/*": {"origins": "*"}})
    
    # Initialize database
    with app.app_context():
        init_db()
        logger.info('Database initialized')
    
    # Initialize services
    from backend.services.token_service import TokenService
    from backend.services.rate_limit_service import RateLimitService
    from backend.services.audit_log_service import AuditLogService
    from backend.services.password_reset_service import PasswordResetService
    from backend.services.email_service import EmailService
    from backend.repositories.password_reset_token_repository import PasswordResetTokenRepository
    from backend.repositories.rate_limit_repository import RateLimitRepository
    from backend.repositories.audit_log_repository import AuditLogRepository
    from backend.repositories.user_repository import UserRepository
    from backend.controllers.password_reset_controller import create_password_reset_routes
    
    # Create repositories
    db = next(get_db())
    token_repository = PasswordResetTokenRepository(db)
    rate_limit_repository = RateLimitRepository(db)
    audit_log_repository = AuditLogRepository(db)
    user_repository = UserRepository(db)
    
    # Create services
    token_service = TokenService(token_repository)
    rate_limit_service = RateLimitService(rate_limit_repository)
    audit_log_service = AuditLogService(audit_log_repository)
    email_service = EmailService()
    
    password_reset_service = PasswordResetService(
        token_service=token_service,
        rate_limit_service=rate_limit_service,
        audit_log_service=audit_log_service,
        user_repository=user_repository,
        email_service=email_service
    )
    
    # Register routes
    password_reset_bp, controller = create_password_reset_routes(
        password_reset_service,
        audit_log_service
    )
    app.register_blueprint(password_reset_bp)
    
    # Store controller in app context for route access
    app.password_reset_controller = controller
    
    # Health check endpoint
    @app.route('/health', methods=['GET'])
    def health_check():
        """Health check endpoint."""
        return jsonify({
            'status': 'healthy',
            'service': 'password-reset-service',
            'features': FeatureFlags.get_all_flags()
        }), 200
    
    # Root endpoint
    @app.route('/', methods=['GET'])
    def root():
        """Root endpoint."""
        return jsonify({
            'service': 'Password Reset Self-Service',
            'version': '1.0.0',
            'endpoints': {
                'health': '/health',
                'password_reset_request': '/api/v1/auth/password-reset/request'
            }
        }), 200
    
    # Error handlers
    @app.errorhandler(404)
    def not_found(error):
        """Handle 404 errors."""
        return jsonify({
            'error': {
                'code': 'NOT_FOUND',
                'message': 'The requested resource was not found'
            }
        }), 404
    
    @app.errorhandler(500)
    def internal_error(error):
        """Handle 500 errors."""
        logger.error(f'Internal server error: {str(error)}')
        return jsonify({
            'error': {
                'code': 'INTERNAL_ERROR',
                'message': 'An internal server error occurred'
            }
        }), 500
    
    logger.info('Flask application created successfully')
    return app


if __name__ == '__main__':
    app = create_app()
    port = int(os.getenv('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=os.getenv('FLASK_ENV') == 'development')
