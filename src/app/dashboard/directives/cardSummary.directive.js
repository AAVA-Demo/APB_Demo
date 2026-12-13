(function(){
'use strict';
angular.module('dashboard').directive('cardSummary',[function(){
return{restrict:'E',scope:{card:'='},template:'<div class="card-summary" ng-click="navigateToCard()"><div class="card-type">{{card.cardType}} - {{card.cardName}}</div><div class="card-number">{{card.maskedNumber}}</div><div class="row" style="margin-top:10px;"><div class="col-xs-6"><small>Credit Limit</small><br><strong>₹{{card.creditLimit|number:2}}</strong></div><div class="col-xs-6"><small>Available</small><br><strong>₹{{card.availableCredit|number:2}}</strong></div></div></div>',link:function(scope,element,attrs){
scope.navigateToCard=function(){
window.location.href='#!/cards/'+scope.card.cardId;};
}};
}]);
})();