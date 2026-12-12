(function(){
'use strict';
angular.module('creditCardApp.multiCardManagement').directive('cardList',function(){
return{restrict:'E',scope:{cards:'=',onSelect:'&'},template:'<div class="row"><div class="col-md-4" ng-repeat="card in cards"><div class="panel" ng-class="{\"panel-primary\":card.selected,\"panel-default\":!card.selected}"><div class="panel-heading"><input type="checkbox" ng-model="card.selected" ng-change="onSelect({card:card})"> {{card.cardType}} - {{card.issuer}}</div><div class="panel-body"><p><strong>Limit:</strong> {{card.creditLimit | currency}}</p><p><strong>Balance:</strong> {{card.currentBalance | currency}}</p><p><strong>Utilization:</strong> {{card.utilizationRate}}%</p></div></div></div></div>'};
});
})();