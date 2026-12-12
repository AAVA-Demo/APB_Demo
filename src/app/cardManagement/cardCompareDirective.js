(function(){
'use strict';
angular.module('creditCardApp.cardManagement').directive('cardCompare',function(){
return{
restrict:'E',
scope:{cards:'='},
template:'<div class="row"><div class="col-md-6" ng-repeat="card in cards"><div class="panel panel-info"><div class="panel-heading"><h4>{{card.cardType}}</h4></div><div class="panel-body"><p><strong>Issuer:</strong> {{card.issuer}}</p><p><strong>Credit Limit:</strong> {{card.creditLimit | currency}}</p><p><strong>Available Credit:</strong> {{card.availableCredit | currency}}</p><p><strong>Utilization Rate:</strong> {{card.utilizationRate | number:2}}%</p><p><strong>Monthly Spend:</strong> {{card.monthlySpend | currency}}</p></div></div></div></div>'
};
});
})();