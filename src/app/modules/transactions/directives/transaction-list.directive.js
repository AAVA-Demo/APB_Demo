(function(){
'use strict';
angular.module('app.transactions').directive('transactionList',[function(){
return{
restrict:'E',
scope:{transactions:'='},
template:'<div class="table-responsive"><table class="table table-striped table-hover"><thead><tr><th>Date</th><th>Card</th><th>Merchant</th><th>Category</th><th>Amount</th><th>Status</th></tr></thead><tbody><tr ng-repeat="t in transactions"><td>{{t.transactionDate|date:"MMM dd, yyyy"}}</td><td>{{t.cardName}}</td><td>{{t.merchant}}</td><td>{{t.category}}</td><td>₹{{t.amount|number:2}}</td><td><span class="label" ng-class="{\"label-success\":t.status===\"Posted\",\"label-warning\":t.status===\"Pending\"}">{{t.status}}</span></td></tr></tbody></table></div>'
};
}]);
})();