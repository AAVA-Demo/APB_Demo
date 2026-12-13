(function() {
  'use strict';
  angular.module('app.transactions')
    .directive('paginationControls', [function() {
      return {
        restrict: 'E',
        scope: {
          pagination: '=',
          onPageChange: '&'
        },
        template: '<div class="text-center">' +
          '<ul class="pagination">' +
          '<li ng-class="{disabled: pagination.currentPage === 1}">' +
          '<a href="" ng-click="goToPage(1)">First</a>' +
          '</li>' +
          '<li ng-class="{disabled: pagination.currentPage === 1}">' +
          '<a href="" ng-click="goToPage(pagination.currentPage - 1)">Previous</a>' +
          '</li>' +
          '<li ng-repeat="page in pages" ng-class="{active: page === pagination.currentPage}">' +
          '<a href="" ng-click="goToPage(page)">{{page}}</a>' +
          '</li>' +
          '<li ng-class="{disabled: pagination.currentPage === pagination.totalPages}">' +
          '<a href="" ng-click="goToPage(pagination.currentPage + 1)">Next</a>' +
          '</li>' +
          '<li ng-class="{disabled: pagination.currentPage === pagination.totalPages}">' +
          '<a href="" ng-click="goToPage(pagination.totalPages)">Last</a>' +
          '</li>' +
          '</ul>' +
          '<p>Page {{pagination.currentPage}} of {{pagination.totalPages}} ({{pagination.totalRecords}} total records)</p>' +
          '</div>',
        link: function(scope) {
          scope.pages = [];

          function updatePages() {
            scope.pages = [];
            var start = Math.max(1, scope.pagination.currentPage - 2);
            var end = Math.min(scope.pagination.totalPages, scope.pagination.currentPage + 2);
            for (var i = start; i <= end; i++) {
              scope.pages.push(i);
            }
          }

          scope.goToPage = function(page) {
            if (page < 1 || page > scope.pagination.totalPages || page === scope.pagination.currentPage) {
              return;
            }
            scope.onPageChange({ newPage: page });
          };

          scope.$watch('pagination.currentPage', updatePages);
          scope.$watch('pagination.totalPages', updatePages);
          updatePages();
        }
      };
    }]);
})();