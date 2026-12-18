"""Error Handler Middleware

Centralized error handling for the application.
"""

from flask import jsonify
from app.utils.logger import logger
import traceback

def register_error_handlers(app):
    """Register error handlers
    
    Args:
        app (Flask): Flask application
    """
    
    @app.errorhandler(400)
    def bad_request(error):
        """Handle 400 Bad Request"""
        return jsonify({
            'success': False,
            'message': 'Bad request',
            'error': str(error)
        }), 400
    
    @app.errorhandler(404)
    def not_found(error):
        """Handle 404 Not Found"""
        return jsonify({
            'success': False,
            'message': 'Resource not found'
        }), 404
    
    @app.errorhandler(500)
    def internal_error(error):
        """Handle 500 Internal Server Error"""
        logger.error(f'Internal server error: {str(error)}')
        logger.error(traceback.format_exc())
        
        return jsonify({
            'success': False,
            'message': 'An unexpected error occurred'
        }), 500
    
    @app.errorhandler(Exception)
    def handle_exception(error):
        """Handle all uncaught exceptions"""
        logger.error(f'Unhandled exception: {str(error)}')
        logger.error(traceback.format_exc())
        
        return jsonify({
            'success': False,
            'message': 'An unexpected error occurred'
        }), 500