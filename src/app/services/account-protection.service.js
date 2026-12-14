(function() {
  'use strict';
  angular.module('fraudAlertApp').service('AccountProtectionService', ['$q', 'CardManagementAPI', 'AuditService', function($q, CardManagementAPI, AuditService) {
    this.initiateProtection = function(caseId, cardId) {
      var self = this;
      var workflow = {workflowId: 'WF-' + Date.now(), caseId: caseId, actions: [], status: 'IN_PROGRESS', slaTarget: 300000};
      var startTime = Date.now();
      return CardManagementAPI.blockCard(cardId).then(function(blockResult) {
        workflow.actions.push({action: 'BLOCK_CARD', status: 'COMPLETED', timestamp: new Date()});
        AuditService.logEvent('CARD_BLOCKED', caseId, {cardId: cardId, workflowId: workflow.workflowId});
        return CardManagementAPI.initiateReplacement(cardId);
      }).then(function(replacementResult) {
        workflow.actions.push({action: 'REPLACEMENT_INITIATED', status: 'COMPLETED', timestamp: new Date()});
        AuditService.logEvent('REPLACEMENT_INITIATED', caseId, {cardId: cardId, workflowId: workflow.workflowId});
        var elapsed = Date.now() - startTime;
        workflow.completedWithinSLA = elapsed < workflow.slaTarget;
        workflow.status = 'COMPLETED';
        return workflow;
      }).catch(function(error) {
        workflow.status = 'FAILED';
        AuditService.logEvent('PROTECTION_WORKFLOW_FAILED', caseId, {error: error, workflowId: workflow.workflowId});
        return $q.reject(workflow);
      });
    };
  }]);
})();