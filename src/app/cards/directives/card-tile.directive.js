(function(){
'use strict';
angular.module('multiCardModule').directive('cardTile',function(){
return{
restrict:'E',
scope:{card:'=',onSelect:'&'},
template:'<div class="card-tile" ng-click="onSelect({cardId:card.cardId})"><div class="issuer">{{card.issuer}}</div><div class="card-number">****{{card.cardNumber.slice(-4)}}</div><p>Limit: {{card.creditLimit | currency}}</p><p>Available: {{card.availableCredit | currency}}</p></div>'
};
});
})();