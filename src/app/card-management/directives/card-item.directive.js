(function(){
'use strict';
angular.module('creditCardApp').directive('cardItem',[cardItem]);
function cardItem(){
return{
restrict:'E',
scope:{card:'=',onSelect:'&',onClick:'&'},
template:'<div class="card-item" ng-click="handleClick()"><div class="row"><div class="col-xs-10"><div><strong>{{card.cardType}}</strong></div><div class="card-number">{{card.cardNumber | maskCardNumber}}</div><div class="text-muted">{{card.cardHolderName}}</div></div><div class="col-xs-2 text-right"><input type="checkbox" ng-click="handleSelect($event)" ng-model="selected"></div></div><hr><div class="row"><div class="col-xs-4"><small>Limit</small><br><strong>{{card.creditLimit | currency}}</strong></div><div class="col-xs-4"><small>Available</small><br><strong>{{card.availableBalance | currency}}</strong></div><div class="col-xs-4"><small>Outstanding</small><br><strong>{{card.outstandingAmount | currency}}</strong></div></div></div>',
link:function(scope,element,attrs){
scope.selected=false;
scope.handleClick=function(){
scope.onClick();
};
scope.handleSelect=function(event){
event.stopPropagation();
scope.onSelect();
};
}
};
}
})();