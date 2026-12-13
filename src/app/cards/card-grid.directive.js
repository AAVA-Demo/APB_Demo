(function(){
'use strict';
angular.module('cardTrackingModule').directive('cardGrid',[function(){
return{restrict:'E',scope:{cards:'=',onSelect:'&'},template:'<div class="card-grid row"><div class="col-xs-12 col-sm-6 col-md-4" ng-repeat="card in cards"><div class="card-grid-item" ng-click="selectCard(card.cardId)"><div class="card-header">{{card.cardType}}</div><div class="card-number">{{card.cardNumber}}</div><div class="card-info"><span>Balance: {{card.outstandingAmount|currency:"₹":0}}</span><br><span>Limit: {{card.totalLimit|currency:"₹":0}}</span></div></div></div></div>',link:function(scope,element,attrs){
scope.selectCard=function(cardId){
scope.onSelect({cardId:cardId});
};
}};
}]);
})();