(function(){
'use strict';
angular.module('creditCardApp').directive('cardTile',[function(){
return{
restrict:'E',
scope:{card:'=',onSelect:'&'},
template:'<div class="card-tile" ng-class="{active:card.isActive}" ng-click="onSelect({cardId:card.cardId})"><div class="card-number">****{{card.cardNumber.slice(-4)}}</div><div class="card-type">{{card.cardType}} - {{card.issuer}}</div><div><strong>Limit:</strong> ${{card.creditLimit|number:2}}</div><div><strong>Balance:</strong> ${{card.currentBalance|number:2}}</div><div><strong>Available:</strong> ${{card.availableCredit|number:2}}</div><div><strong>Utilization:</strong> {{card.utilization}}%</div></div>'
};
}]);
})();