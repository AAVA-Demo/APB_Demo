(function() {
  'use strict';
  angular.module('cardManagement')
    .filter('cardStatusFilter', [function() {
      return function(status) {
        if (!status) return 'Unknown';
        const statusMap = {
          'Active': 'Active',
          'Inactive': 'Inactive',
          'Blocked': 'Blocked',
          'Expired': 'Expired'
        };
        return statusMap[status] || status;
      };
    }]);
})();