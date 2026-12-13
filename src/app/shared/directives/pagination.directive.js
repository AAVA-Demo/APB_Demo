(function() {
  'use strict';
  angular.module('creditCardApp')
    .directive('pagination', [function() {
      return {
        restrict: 'E',
        scope: {
          currentPage: '=',
          totalPages: '=',
          onPageChange: '&'
        },
        template: '<div class="pagination-container">' +
          '<button class="btn btn-sm btn-default" ng-click="prevPage()" ng-disabled="currentPage === 1">Previous</button>' +
          '<span class="page-info">Page {{currentPage}} of {{totalPages}}</span>' +
          '<button class="btn btn-sm btn-default" ng-click="nextPage()" ng-disabled="currentPage === totalPages">Next</button>' +
          '</div>',
        link: function(scope) {
          scope.prevPage = function() {
            if (scope.currentPage > 1) {
              scope.currentPage--;
              scope.onPageChange({ page: scope.currentPage });
            }
          };
          scope.nextPage = function() {
            if (scope.currentPage < scope.totalPages) {
              scope.currentPage++;
              scope.onPageChange({ page: scope.currentPage });
            }
          };
        }
      };
    }]);
})();