(function(){
'use strict';
angular.module('creditCardApp').directive('cardDisplay',function(){
return{
restrict:'E',
scope:{card:'=',onSelect:'&'},
template:'<div class="card-tile" ng-click="selectCard()"><div class="card-number">{{card.cardNumber}}</div><div class="card-details"><p><strong>{{card.cardType}}</strong> - {{card.issuer}}</p><p>Limit: ${{card.creditLimit | number:2}}</p><p>Available: ${{card.availableBalance | number:2}}</p><p>Status: <span class="label" ng-class="{\"label-success\":card.status===\"Active\",\"label-danger\":card.status!==\"Active\"}">{{card.status}}</span></p></div></div>',
link:function(scope){
scope.selectCard=function(){
if(scope.onSelect){
scope.onSelect({card:scope.card});
}
};
}
};
});
})();