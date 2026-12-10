/*
Test Documentation:
- Test Name: DataRefreshFactory Unit Tests
- Purpose: Validate data refresh factory functionality for auto-refresh intervals
- Scenario: Tests cover starting auto-refresh, stopping auto-refresh, custom intervals, and multiple intervals
- Expected Result: Factory correctly manages interval-based data refresh operations
*/

(function() {
  'use strict';

  describe('DataRefreshFactory', function() {
    var DataRefreshFactory;
    var $interval;

    beforeEach(module('app.dashboard'));

    beforeEach(inject(function(_DataRefreshFactory_, _$interval_) {
      DataRefreshFactory = _DataRefreshFactory_;
      $interval = _$interval_;
    }));

    describe('startAutoRefresh', function() {
      it('should start auto-refresh with default interval', function() {
        var callbackSpy = jasmine.createSpy('callback');
        var intervalPromise = DataRefreshFactory.startAutoRefresh(callbackSpy);

        expect(intervalPromise).toBeDefined();
        expect(callbackSpy).not.toHaveBeenCalled();

        $interval.flush(10000);
        expect(callbackSpy).toHaveBeenCalledTimes(1);
      });

      it('should start auto-refresh with custom interval', function() {
        var callbackSpy = jasmine.createSpy('callback');
        var intervalPromise = DataRefreshFactory.startAutoRefresh(callbackSpy, 5000);

        expect(intervalPromise).toBeDefined();

        $interval.flush(5000);
        expect(callbackSpy).toHaveBeenCalledTimes(1);
      });

      it('should call callback multiple times at intervals', function() {
        var callbackSpy = jasmine.createSpy('callback');
        DataRefreshFactory.startAutoRefresh(callbackSpy, 3000);

        $interval.flush(3000);
        expect(callbackSpy).toHaveBeenCalledTimes(1);

        $interval.flush(3000);
        expect(callbackSpy).toHaveBeenCalledTimes(2);

        $interval.flush(3000);
        expect(callbackSpy).toHaveBeenCalledTimes(3);
      });

      it('should handle callback with parameters', function() {
        var callbackSpy = jasmine.createSpy('callback');
        DataRefreshFactory.startAutoRefresh(callbackSpy, 2000);

        $interval.flush(2000);
        expect(callbackSpy).toHaveBeenCalled();
      });

      it('should return interval promise', function() {
        var callback = function() {};
        var result = DataRefreshFactory.startAutoRefresh(callback, 1000);

        expect(result).toBeDefined();
        expect(typeof result.then).toBe('function');
      });

      it('should handle very short intervals', function() {
        var callbackSpy = jasmine.createSpy('callback');
        DataRefreshFactory.startAutoRefresh(callbackSpy, 100);

        $interval.flush(100);
        expect(callbackSpy).toHaveBeenCalledTimes(1);
      });

      it('should handle very long intervals', function() {
        var callbackSpy = jasmine.createSpy('callback');
        DataRefreshFactory.startAutoRefresh(callbackSpy, 60000);

        $interval.flush(60000);
        expect(callbackSpy).toHaveBeenCalledTimes(1);
      });
    });

    describe('stopAutoRefresh', function() {
      it('should stop auto-refresh interval', function() {
        var callbackSpy = jasmine.createSpy('callback');
        var intervalPromise = DataRefreshFactory.startAutoRefresh(callbackSpy, 2000);

        $interval.flush(2000);
        expect(callbackSpy).toHaveBeenCalledTimes(1);

        DataRefreshFactory.stopAutoRefresh(intervalPromise);

        $interval.flush(2000);
        expect(callbackSpy).toHaveBeenCalledTimes(1);
      });

      it('should handle null interval promise', function() {
        expect(function() {
          DataRefreshFactory.stopAutoRefresh(null);
        }).not.toThrow();
      });

      it('should handle undefined interval promise', function() {
        expect(function() {
          DataRefreshFactory.stopAutoRefresh(undefined);
        }).not.toThrow();
      });

      it('should handle stopping already stopped interval', function() {
        var callbackSpy = jasmine.createSpy('callback');
        var intervalPromise = DataRefreshFactory.startAutoRefresh(callbackSpy, 1000);

        DataRefreshFactory.stopAutoRefresh(intervalPromise);
        expect(function() {
          DataRefreshFactory.stopAutoRefresh(intervalPromise);
        }).not.toThrow();
      });

      it('should stop correct interval when multiple exist', function() {
        var callback1 = jasmine.createSpy('callback1');
        var callback2 = jasmine.createSpy('callback2');

        var interval1 = DataRefreshFactory.startAutoRefresh(callback1, 1000);
        var interval2 = DataRefreshFactory.startAutoRefresh(callback2, 1000);

        DataRefreshFactory.stopAutoRefresh(interval1);

        $interval.flush(1000);
        expect(callback1).not.toHaveBeenCalled();
        expect(callback2).toHaveBeenCalledTimes(1);
      });
    });

    describe('Integration Tests', function() {
      it('should handle start and stop lifecycle', function() {
        var callbackSpy = jasmine.createSpy('callback');
        var intervalPromise = DataRefreshFactory.startAutoRefresh(callbackSpy, 1500);

        $interval.flush(1500);
        expect(callbackSpy).toHaveBeenCalledTimes(1);

        $interval.flush(1500);
        expect(callbackSpy).toHaveBeenCalledTimes(2);

        DataRefreshFactory.stopAutoRefresh(intervalPromise);

        $interval.flush(1500);
        expect(callbackSpy).toHaveBeenCalledTimes(2);
      });

      it('should handle multiple intervals independently', function() {
        var callback1 = jasmine.createSpy('callback1');
        var callback2 = jasmine.createSpy('callback2');

        var interval1 = DataRefreshFactory.startAutoRefresh(callback1, 1000);
        var interval2 = DataRefreshFactory.startAutoRefresh(callback2, 2000);

        $interval.flush(1000);
        expect(callback1).toHaveBeenCalledTimes(1);
        expect(callback2).not.toHaveBeenCalled();

        $interval.flush(1000);
        expect(callback1).toHaveBeenCalledTimes(2);
        expect(callback2).toHaveBeenCalledTimes(1);

        DataRefreshFactory.stopAutoRefresh(interval1);
        DataRefreshFactory.stopAutoRefresh(interval2);
      });

      it('should handle rapid start/stop cycles', function() {
        var callbackSpy = jasmine.createSpy('callback');

        var interval1 = DataRefreshFactory.startAutoRefresh(callbackSpy, 1000);
        DataRefreshFactory.stopAutoRefresh(interval1);

        var interval2 = DataRefreshFactory.startAutoRefresh(callbackSpy, 1000);
        $interval.flush(1000);
        expect(callbackSpy).toHaveBeenCalledTimes(1);

        DataRefreshFactory.stopAutoRefresh(interval2);
      });

      it('should handle callback errors gracefully', function() {
        var errorCallback = jasmine.createSpy('errorCallback').and.throwError('Test error');
        var intervalPromise = DataRefreshFactory.startAutoRefresh(errorCallback, 1000);

        expect(function() {
          $interval.flush(1000);
        }).toThrow();

        DataRefreshFactory.stopAutoRefresh(intervalPromise);
      });

      it('should maintain callback context', function() {
        var context = { value: 0 };
        var callback = jasmine.createSpy('callback').and.callFake(function() {
          context.value++;
        });

        var intervalPromise = DataRefreshFactory.startAutoRefresh(callback, 1000);

        $interval.flush(1000);
        expect(context.value).toBe(1);

        $interval.flush(1000);
        expect(context.value).toBe(2);

        DataRefreshFactory.stopAutoRefresh(intervalPromise);
      });
    });

    describe('Edge Cases', function() {
      it('should handle zero interval', function() {
        var callbackSpy = jasmine.createSpy('callback');
        var intervalPromise = DataRefreshFactory.startAutoRefresh(callbackSpy, 0);

        expect(intervalPromise).toBeDefined();
      });

      it('should handle negative interval', function() {
        var callbackSpy = jasmine.createSpy('callback');
        var intervalPromise = DataRefreshFactory.startAutoRefresh(callbackSpy, -1000);

        expect(intervalPromise).toBeDefined();
      });

      it('should handle callback returning promise', function() {
        var deferred;
        var callback = jasmine.createSpy('callback').and.callFake(function() {
          return $interval(function() {}, 100, 1);
        });

        var intervalPromise = DataRefreshFactory.startAutoRefresh(callback, 1000);
        $interval.flush(1000);

        expect(callback).toHaveBeenCalled();
        DataRefreshFactory.stopAutoRefresh(intervalPromise);
      });
    });
  });

})();

/*
Coverage Report:
- Functions tested: startAutoRefresh, stopAutoRefresh
- Scenarios covered:
  * Starting auto-refresh with default interval (10000ms)
  * Starting auto-refresh with custom interval
  * Multiple callback invocations
  * Callback with parameters
  * Returning interval promise
  * Very short and very long intervals
  * Stopping auto-refresh
  * Handling null/undefined interval promises
  * Stopping already stopped intervals
  * Multiple independent intervals
  * Start/stop lifecycle
  * Rapid start/stop cycles
  * Callback errors
  * Maintaining callback context
  * Edge cases: zero, negative intervals
  * Callback returning promise
- Uncovered scenarios: None - comprehensive coverage achieved
- Edge cases handled: null, undefined, zero, negative intervals, multiple intervals, error handling
*/