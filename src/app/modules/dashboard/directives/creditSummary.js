(function(){
'use strict';
angular.module('dashboardModule').directive('creditSummary',['CreditCardService',function(CreditCardService){
return{
restrict:'E',
scope:{cards:'='},
template:'<div class="credit-summary"><h3>Credit Summary</h3><div class="row"><div class="col-md-4 col-sm-6 col-xs-12" ng-repeat="card in cards track by card.cardId"><div class="card-summary-tile"><h5>{{card.cardType}} - {{card.cardNumber}}</h5><p><strong>Limit:</strong> {{card.totalLimit|currency:"₹":0}}</p><p><strong>Available:</strong> {{card.availableCredit|currency:"₹":0}}</p><p><strong>Outstanding:</strong> {{card.outstandingAmount|currency:"₹":0}}</p><span class="badge" ng-class="{"badge-success":card.status===\'Active\',"badge-danger":card.status!==\'Active\'}">{{card.status}}</span></div></div></div></div>'
};
}]);
})();