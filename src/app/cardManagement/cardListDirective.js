(function(){
'use strict';
angular.module('creditCardApp.cardManagement').directive('cardList',function(){
return{
restrict:'E',
scope:{cards:'=',onSelect:'&'},
template:'<div class="row"><div class="col-md-4" ng-repeat="card in cards"><div class="panel panel-default" ng-click="selectCard(card)" style="cursor:pointer;"><div class="panel-heading"><h5>{{card.cardType}}</h5></div><div class="panel-body"><p><strong>Issuer:</strong> {{card.issuer}}</p><p><strong>Balance:</strong> {{card.currentBalance | currency}}</p><p><strong>Limit:</strong> {{card.creditLimit | currency}}</p></div></div></div></div>',
link:function(scope){
scope.selectCard=function(card){
scope.onSelect({card:card});
};
}
};
});
})();