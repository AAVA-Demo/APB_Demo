(function(){
'use strict';
angular.module('multiCardModule').directive('cardTile',[function(){
return{restrict:'E',scope:{card:'=',onSelect:'&'},template:'<div class="col-xs-12 col-sm-6 col-md-4"><div class="panel panel-default" ng-click="onSelect({cardId:card.cardId})" style="cursor:pointer;"><div class="panel-heading"><strong>{{card.cardType}}</strong> - {{card.cardNumber}}</div><div class="panel-body"><p>Limit: {{card.creditLimit | currency}}</p><p>Available: {{card.availableBalance | currency}}</p><p>Balance: {{card.currentBalance | currency}}</p><p>Status: <span class="label" ng-class="{\"label-success\":card.status===\"Active\",\"label-danger\":card.status!==\"Active\"}">{{card.status}}</span></p></div></div></div>'};
}]);
})();