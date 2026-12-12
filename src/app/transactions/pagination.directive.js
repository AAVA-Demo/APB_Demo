angular.module('transactionModule')
  .directive('pagination', [function() {
    return {
      restrict: 'E',
      scope: {
        currentPage: '=',
        totalPages: '=',
        onPageChange: '&'
      },
      template: '<div class="text-center"><button class="btn btn-default" ng-disabled="currentPage === 1" ng-click="changePage(currentPage - 1)">Previous</button><span style="margin: 0 15px;">Page {{currentPage}} of {{totalPages}}</span><button class="btn btn-default" ng-disabled="currentPage === totalPages" ng-click="changePage(currentPage + 1)">Next</button></div>',
      link: function(scope) {
        scope.changePage = function(page) {
          scope.onPageChange({page: page});
        };
      }
    };
  }]);