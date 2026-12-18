"""Logger Utility

Configures application logging.
"""

import logging
import sys
from logging.handlers import RotatingFileHandler
import os

# Create logger
logger = logging.getLogger('password_reset_app')
logger.setLevel(logging.INFO)

# Create formatters
detailed_formatter = logging.Formatter(
    '%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)

simple_formatter = logging.Formatter(
    '%(levelname)s - %(message)s'
)

# Console handler
console_handler = logging.StreamHandler(sys.stdout)
console_handler.setLevel(logging.INFO)
console_handler.setFormatter(simple_formatter)
logger.addHandler(console_handler)

# File handler (if logs directory exists)
if os.path.exists('logs'):
    file_handler = RotatingFileHandler(
        'logs/app.log',
        maxBytes=10485760,  # 10MB
        backupCount=10
    )
    file_handler.setLevel(logging.INFO)
    file_handler.setFormatter(detailed_formatter)
    logger.addHandler(file_handler)

# Prevent duplicate logs
logger.propagate = False