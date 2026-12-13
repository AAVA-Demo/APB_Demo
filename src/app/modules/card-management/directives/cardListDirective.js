(function(){
'use strict';
angular.module('cardManagementModule').directive('cardList',[function(){
return{
restrict:'E',scope:{cards:'=',onCardClick:'&'},template:'<div class="row"><div class="col-xs-12 col-sm-6 col-md-4" ng-repeat="card in cards"><div class="card-item" ng-click="selectCard(card)"><div class="card-number">{{card.cardName}}</div><div class="card-balance">{{card.cardNumber}}</div><div class="card-balance">Limit: {{formatCurrency(card.creditLimit)}}</div><div class="card-balance">Available: {{formatCurrency(card.availableCredit)}}</div><div class="card-balance">Monthly Spend: {{formatCurrency(card.monthlySpend)}}</div></div></div></div>',link:function(scope,element,attrs){
scope.selectCard=function(card){
scope.onCardClick({card:card});
};
scope.formatCurrency=function(value){
return'$'+value.toFixed(2).replace(/\d(?=(\d{3})+\.)/g,'$&,');
};
}
};
}]);
})();