(function(){
'use strict';
angular.module('creditCardApp').directive('cardListDirective',['CardService',function(CardService){
return{
restrict:'E',
scope:{cards:'='},
template:'<div class="row">'+
'<div class="col-md-4 col-sm-6 col-xs-12" ng-repeat="card in cards track by card.cardId">'+
'<div class="card-tile" ng-click="selectCard(card.cardId)">'+
'<div class="card-type">{{card.cardType}} - {{card.issuer}}</div>'+
'<div class="card-number">{{card.cardNumber}}</div>'+
'<div><strong>{{card.cardName}}</strong></div>'+
'<div>Credit Limit: {{card.creditLimit | currency:"₹":0}}</div>'+
'<div>Available: {{card.availableCredit | currency:"₹":0}}</div>'+
'<div>Balance: {{card.currentBalance | currency:"₹":0}}</div>'+
'</div>'+
'</div>'+
'</div>',
link:function(scope){
scope.selectCard=function(cardId){
CardService.selectCard(cardId);
};
}
};
}]);
})();