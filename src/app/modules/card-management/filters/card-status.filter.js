(function() {
  'use strict';
  angular.module('creditCard.management')
    .filter('cardStatusFilter', [function() {
      return function(status) {
        var statusMap = {
          'ACTIVE': 'Active',
          'INACTIVE': 'Inactive',
          'BLOCKED': 'Blocked'
        };
        return statusMap[status] || status;
      };
    }]);
})();