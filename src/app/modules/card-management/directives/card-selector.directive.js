(function(){
'use strict';
angular.module('creditCardApp.cardManagement').directive('cardSelector',function(){
return{
restrict:'E',
scope:{
card:'=',
onSelect:'&'
},
template:'<div class="card-tile" ng-class="{selected:card.selected}" ng-click="selectCard()"><h4>{{card.cardType}}</h4><p><strong>****{{card.cardNumber.slice(-4)}}</strong></p><p>Limit: ${{card.creditLimit|number:2}}</p><p>Available: ${{card.availableCredit|number:2}}</p><p>Outstanding: ${{card.outstandingBalance|number:2}}</p></div>',
link:function(scope){
scope.selectCard=function(){
scope.onSelect({cardId:scope.card.cardId});
};
}
};
});
})();