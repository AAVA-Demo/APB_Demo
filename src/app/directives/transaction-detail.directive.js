(function(){
'use strict';
angular.module('creditCardApp').directive('transactionDetail',[function(){
return{restrict:'E',scope:{transaction:'='},template:'<div class="panel panel-default"><div class="panel-heading"><strong>Transaction Details</strong></div><div class="panel-body"><dl class="dl-horizontal"><dt>Transaction ID</dt><dd>{{transaction.transactionId}}</dd><dt>Card</dt><dd>{{transaction.cardName}}</dd><dt>Merchant</dt><dd>{{transaction.merchantName}}</dd><dt>Amount</dt><dd>{{transaction.amount | currency}}</dd><dt>Date</dt><dd>{{transaction.transactionDate | date:\'medium\'}}</dd><dt>Category</dt><dd>{{transaction.category}}</dd><dt>Status</dt><dd>{{transaction.status}}</dd><dt>Description</dt><dd>{{transaction.description}}</dd></dl></div></div>'};
}]);
})();