(function(){
'use strict';
angular.module('cardManagementModule').directive('cardSelector',function(){
return{
restrict:'E',
scope:{cards:'=',onSelect:'&'},
template:'<div class="row"><div class="col-md-4 col-sm-6" ng-repeat="card in cards track by card.cardId"><div class="card-tile" ng-click="onSelect({cardId:card.cardId})"><div class="issuer">{{card.issuer}}</div><div class="card-number">****{{card.cardNumber.slice(-4)}}</div><p>{{card.cardHolderName}}</p></div></div></div>'
};
});
})();