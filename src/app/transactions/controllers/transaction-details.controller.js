(function() {
'use strict';
angular.module('app.transactions').controller('TransactionDetailsController', ['$scope', '$routeParams', 'TransactionService', function($scope, $routeParams, TransactionService) {
const vm = this;
vm.transaction = null;
vm.loading = true;
vm.error = null;
const transactionId = $routeParams.id;
TransactionService.getTransactionById(transactionId).then(data => {
vm.transaction = data;
vm.loading = false;
}).catch(err => {
vm.error = 'Failed to load transaction details.';
vm.loading = false;
});
}]);
})();