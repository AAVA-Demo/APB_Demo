(function(){
'use strict';
angular.module('creditCardApp').directive('cardTile',[function(){
return{
restrict:'E',
scope:{card:'=',onSelect:'&'},
template:'<div class="card-tile" ng-click="selectCard()"><div class="card-header"><span class="card-type">{{card.cardType}}</span><span class="card-number">{{card.cardNumber}}</span></div><div class="card-body"><div class="card-detail"><label>Credit Limit:</label><span>{{card.creditLimit|currency:"₹"}}</span></div><div class="card-detail"><label>Available:</label><span>{{card.availableCredit|currency:"₹"}}</span></div><div class="card-detail"><label>Outstanding:</label><span>{{card.outstandingBalance|currency:"₹"}}</span></div></div></div>',
link:function(scope){
scope.selectCard=function(){
scope.onSelect({card:scope.card});
};
}
};
}]);
})();