angular.module('transactionModule').directive('paginationControl', [function() {
  return {
    restrict: 'E',
    scope: {
      pagination: '=',
      onPageChange: '&',
      onNext: '&',
      onPrevious: '&'
    },
    templateUrl: 'src/app/transaction/directives/pagination-control.template.html',
    link: function(scope) {
      scope.getPageNumbers = function() {
        var pages = [];
        for (var i = 1; i <= scope.pagination.totalPages; i++) {
          pages.push(i);
        }
        return pages;
      };
      scope.goToPage = function(page) {
        scope.onPageChange({page: page});
      };
      scope.next = function() {
        scope.onNext();
      };
      scope.previous = function() {
        scope.onPrevious();
      };
    }
  };
}]);