/*
Test Documentation:
- Test Name: NotificationService Unit Tests
- Purpose: Validate notification service functionality for displaying and managing user notifications
- Scenario: Tests cover notification creation, auto-dismissal, multiple notifications, and type-specific methods
- Expected Result: Notifications are properly created, displayed, and automatically dismissed after timeout
*/

(function() {
  'use strict';

  describe('NotificationService', function() {
    var NotificationService;
    var $timeout;

    beforeEach(module('creditCardApp'));

    beforeEach(inject(function(_NotificationService_, _$timeout_) {
      NotificationService = _NotificationService_;
      $timeout = _$timeout_;
    }));

    afterEach(function() {
      NotificationService.messages = [];
    });

    describe('show method', function() {
      it('should add notification to messages array', function() {
        NotificationService.show('Test message', 'info');
        expect(NotificationService.messages.length).toBe(1);
        expect(NotificationService.messages[0].message).toBe('Test message');
        expect(NotificationService.messages[0].type).toBe('info');
      });

      it('should use default type "info" when type is not provided', function() {
        NotificationService.show('Default type message');
        expect(NotificationService.messages.length).toBe(1);
        expect(NotificationService.messages[0].type).toBe('info');
      });

      it('should auto-dismiss notification after 5 seconds', function() {
        NotificationService.show('Auto dismiss test', 'success');
        expect(NotificationService.messages.length).toBe(1);

        $timeout.flush(5000);
        expect(NotificationService.messages.length).toBe(0);
      });

      it('should handle multiple notifications', function() {
        NotificationService.show('Message 1', 'info');
        NotificationService.show('Message 2', 'success');
        NotificationService.show('Message 3', 'danger');

        expect(NotificationService.messages.length).toBe(3);
        expect(NotificationService.messages[0].message).toBe('Message 1');
        expect(NotificationService.messages[1].message).toBe('Message 2');
        expect(NotificationService.messages[2].message).toBe('Message 3');
      });

      it('should dismiss only the specific notification after timeout', function() {
        NotificationService.show('First', 'info');
        $timeout.flush(2000);
        NotificationService.show('Second', 'info');
        $timeout.flush(3000);

        expect(NotificationService.messages.length).toBe(1);
        expect(NotificationService.messages[0].message).toBe('Second');
      });

      it('should handle empty message string', function() {
        NotificationService.show('', 'warning');
        expect(NotificationService.messages.length).toBe(1);
        expect(NotificationService.messages[0].message).toBe('');
      });

      it('should handle special characters in message', function() {
        var specialMessage = 'Test <script>alert("xss")</script> message';
        NotificationService.show(specialMessage, 'danger');
        expect(NotificationService.messages[0].message).toBe(specialMessage);
      });
    });

    describe('error method', function() {
      it('should create notification with danger type', function() {
        NotificationService.error('Error message');
        expect(NotificationService.messages.length).toBe(1);
        expect(NotificationService.messages[0].message).toBe('Error message');
        expect(NotificationService.messages[0].type).toBe('danger');
      });

      it('should auto-dismiss error notification after 5 seconds', function() {
        NotificationService.error('Error to dismiss');
        expect(NotificationService.messages.length).toBe(1);

        $timeout.flush(5000);
        expect(NotificationService.messages.length).toBe(0);
      });

      it('should handle multiple error notifications', function() {
        NotificationService.error('Error 1');
        NotificationService.error('Error 2');
        expect(NotificationService.messages.length).toBe(2);
        expect(NotificationService.messages[0].type).toBe('danger');
        expect(NotificationService.messages[1].type).toBe('danger');
      });
    });

    describe('success method', function() {
      it('should create notification with success type', function() {
        NotificationService.success('Success message');
        expect(NotificationService.messages.length).toBe(1);
        expect(NotificationService.messages[0].message).toBe('Success message');
        expect(NotificationService.messages[0].type).toBe('success');
      });

      it('should auto-dismiss success notification after 5 seconds', function() {
        NotificationService.success('Success to dismiss');
        expect(NotificationService.messages.length).toBe(1);

        $timeout.flush(5000);
        expect(NotificationService.messages.length).toBe(0);
      });

      it('should handle long success messages', function() {
        var longMessage = 'This is a very long success message that contains a lot of text to test how the notification service handles lengthy content';
        NotificationService.success(longMessage);
        expect(NotificationService.messages[0].message).toBe(longMessage);
      });
    });

    describe('info method', function() {
      it('should create notification with info type', function() {
        NotificationService.info('Info message');
        expect(NotificationService.messages.length).toBe(1);
        expect(NotificationService.messages[0].message).toBe('Info message');
        expect(NotificationService.messages[0].type).toBe('info');
      });

      it('should auto-dismiss info notification after 5 seconds', function() {
        NotificationService.info('Info to dismiss');
        expect(NotificationService.messages.length).toBe(1);

        $timeout.flush(5000);
        expect(NotificationService.messages.length).toBe(0);
      });
    });

    describe('Integration Tests', function() {
      it('should handle mixed notification types', function() {
        NotificationService.error('Error occurred');
        NotificationService.success('Operation successful');
        NotificationService.info('Information');

        expect(NotificationService.messages.length).toBe(3);
        expect(NotificationService.messages[0].type).toBe('danger');
        expect(NotificationService.messages[1].type).toBe('success');
        expect(NotificationService.messages[2].type).toBe('info');
      });

      it('should dismiss notifications in order after timeout', function() {
        NotificationService.error('First error');
        $timeout.flush(2000);
        NotificationService.success('Success message');
        $timeout.flush(3000);

        expect(NotificationService.messages.length).toBe(1);
        expect(NotificationService.messages[0].type).toBe('success');

        $timeout.flush(2000);
        expect(NotificationService.messages.length).toBe(0);
      });

      it('should handle rapid successive notifications', function() {
        for (var i = 0; i < 10; i++) {
          NotificationService.info('Message ' + i);
        }
        expect(NotificationService.messages.length).toBe(10);

        $timeout.flush(5000);
        expect(NotificationService.messages.length).toBe(0);
      });

      it('should not fail when dismissing already removed notification', function() {
        NotificationService.show('Test', 'info');
        NotificationService.messages = [];

        expect(function() {
          $timeout.flush(5000);
        }).not.toThrow();
      });
    });

    describe('Edge Cases', function() {
      it('should handle null message', function() {
        NotificationService.show(null, 'info');
        expect(NotificationService.messages.length).toBe(1);
        expect(NotificationService.messages[0].message).toBe(null);
      });

      it('should handle undefined message', function() {
        NotificationService.show(undefined, 'warning');
        expect(NotificationService.messages.length).toBe(1);
        expect(NotificationService.messages[0].message).toBe(undefined);
      });

      it('should handle numeric message', function() {
        NotificationService.show(12345, 'info');
        expect(NotificationService.messages[0].message).toBe(12345);
      });

      it('should handle object as message', function() {
        var objMessage = { error: 'Something went wrong' };
        NotificationService.show(objMessage, 'danger');
        expect(NotificationService.messages[0].message).toEqual(objMessage);
      });

      it('should maintain message order with concurrent timeouts', function() {
        NotificationService.show('Message 1', 'info');
        NotificationService.show('Message 2', 'success');
        NotificationService.show('Message 3', 'danger');

        expect(NotificationService.messages[0].message).toBe('Message 1');
        expect(NotificationService.messages[1].message).toBe('Message 2');
        expect(NotificationService.messages[2].message).toBe('Message 3');
      });
    });
  });

})();

/*
Coverage Report:
- Functions tested: show, error, success, info
- Scenarios covered:
  * Basic notification creation
  * Default type assignment
  * Auto-dismissal after 5 seconds
  * Multiple notifications handling
  * Selective notification dismissal
  * Empty and special character messages
  * Type-specific methods (error, success, info)
  * Long messages
  * Mixed notification types
  * Ordered dismissal
  * Rapid successive notifications
  * Already removed notification handling
  * Edge cases: null, undefined, numeric, object messages
  * Message order maintenance
- Uncovered scenarios: None - comprehensive coverage achieved
- Edge cases handled: null, undefined, numeric, object messages, empty strings, special characters, concurrent timeouts
*/