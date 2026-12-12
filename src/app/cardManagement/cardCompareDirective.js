(function(){
'use strict';
angular.module('creditCardApp.cardManagement').directive('cardCompare',function(){
return{restrict:'E',scope:{cards:'='},template:'<div class="row"><div class="col-md-6" ng-repeat="card in cards"><div class="panel panel-info"><div class="panel-heading">{{card.cardType}} - {{card.issuer}}</div><div class="panel-body"><p><strong>Credit Limit:</strong> {{card.creditLimit | currency}}</p><p><strong>Available Credit:</strong> {{card.availableCredit | currency}}</p><p><strong>Current Balance:</strong> {{card.currentBalance | currency}}</p><p><strong>Utilization Rate:</strong> {{((card.creditLimit-card.availableCredit)/card.creditLimit*100).toFixed(2)}}%</p></div></div></div></div>'};
});
})();