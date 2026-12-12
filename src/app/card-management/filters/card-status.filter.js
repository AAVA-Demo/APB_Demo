(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .filter('cardStatus', cardStatus);
  function cardStatus() {
    return function(status) {
      var statusMap = {
        'active': 'Active',
        'inactive': 'Inactive',
        'blocked': 'Blocked'
      };
      return statusMap[status] || status;
    };
  }
})();