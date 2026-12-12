(function() {
'use strict';
angular.module('transactionModule').controller('TransactionDetailController', ['$routeParams', '$location', 'TransactionService', function($routeParams, $location, TransactionService) {
var vm = this;
vm.transaction = null;
vm.isLoading = true;
vm.errorMessage = null;
vm.loadTransactionDetail = function() {
vm.isLoading = true;
vm.errorMessage = null;
var transactionId = $routeParams.id;
TransactionService.getTransactionById(transactionId).then(function(transaction) {
if (transaction) {
vm.transaction = transaction;
} else {
vm.errorMessage = 'Transaction not found.';
}
vm.isLoading = false;
}).catch(function(error) {
vm.errorMessage = 'Failed to load transaction details. Please try again.';
vm.isLoading = false;
});
};
vm.goBack = function() {
$location.path('/transactions');
};
vm.loadTransactionDetail();
}]);
})();