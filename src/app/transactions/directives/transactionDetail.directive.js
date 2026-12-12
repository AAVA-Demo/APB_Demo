(function(){
'use strict';
angular.module('transactions.module').directive('transactionDetail',[function(){
return{restrict:'E',scope:{transaction:'='},template:'<div class="transaction-detail"><p><strong>Merchant:</strong> {{transaction.merchantName}}</p><p><strong>Amount:</strong> {{transaction.amount | currency}}</p><p><strong>Date:</strong> {{transaction.transactionDate | date:"medium"}}</p><p><strong>Category:</strong> {{transaction.category}}</p><p><strong>Status:</strong> {{transaction.status}}</p><p><strong>Description:</strong> {{transaction.description}}</p></div>'};
}]);
})();