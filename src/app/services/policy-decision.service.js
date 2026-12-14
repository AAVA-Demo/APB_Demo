(function() {
  'use strict';
  angular.module('fraudAlertApp').service('PolicyDecisionService', ['$q', 'ConfigService', function($q, ConfigService) {
    this.applyPolicy = function(riskDecision) {
      return ConfigService.getThresholds().then(function(thresholds) {
        var score = riskDecision.riskScore;
        var action;
        if (score < thresholds.low) {
          action = 'APPROVE';
        } else if (score < thresholds.medium) {
          action = 'APPROVE';
        } else if (score < thresholds.high) {
          action = 'ALERT';
        } else {
          action = 'DECLINE';
        }
        riskDecision.decision = action;
        return action;
      });
    };
  }]);
})();