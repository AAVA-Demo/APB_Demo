(function(){
'use strict';
angular.module('cardManagementModule').directive('cardDetailView',[function(){
return{restrict:'E',scope:{card:'='},template:'<div class="card-detail-view" ng-if="card"><h4>Card Details</h4><table class="table table-bordered"><tr><td>Card Number</td><td>{{card.cardNumber}}</td></tr><tr><td>Card Type</td><td>{{card.cardType}}</td></tr><tr><td>Bank Name</td><td>{{card.bankName}}</td></tr><tr><td>Total Limit</td><td>{{card.totalLimit|currency:"₹":0}}</td></tr><tr><td>Outstanding</td><td>{{card.outstandingAmount|currency:"₹":0}}</td></tr><tr><td>Available Credit</td><td>{{card.availableCredit|currency:"₹":0}}</td></tr><tr><td>Monthly Spend</td><td>{{card.monthlySpend|currency:"₹":0}}</td></tr></table></div>'};
}]);
})();