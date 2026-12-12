angular.module('transactionModule').directive('transactionFilter', [function() {
  return {
    restrict: 'E',
    scope: {
      filterParams: '=',
      onApply: '&',
      onClear: '&'
    },
    templateUrl: 'src/app/transaction/directives/transaction-filter.template.html'
  };
}]);