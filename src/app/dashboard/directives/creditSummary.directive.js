(function(){
'use strict';
angular.module('dashboard').directive('creditSummary',[function(){
return{restrict:'E',scope:{cards:'='},template:'<div class="credit-summary"><h4>Credit Cards Summary</h4><div class="row"><div class="col-xs-12 col-sm-6 col-md-4" ng-repeat="card in cards track by card.cardId"><div class="card-mini"><div class="card-header"><span class="card-type">{{card.cardType}}</span><span class="card-number">{{card.cardNumber}}</span></div><div class="card-body"><div class="card-stat"><span class="label">Limit:</span><span class="value">{{card.creditLimit|currency:"₹":0}}</span></div><div class="card-stat"><span class="label">Available:</span><span class="value">{{card.availableCredit|currency:"₹":0}}</span></div><div class="card-stat"><span class="label">Outstanding:</span><span class="value">{{card.outstandingAmount|currency:"₹":0}}</span></div></div></div></div></div></div>'};
}]);
})();