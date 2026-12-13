(function(){
'use strict';
angular.module('creditCardApp').directive('cardItem',[function(){
return{
restrict:'E',
scope:{card:'=',onSelect:'&'},
template:'<div class="panel panel-default card-item" ng-click="selectCard()"><div class="panel-body"><h4>{{card.cardType}} - {{card.lastFourDigits}}</h4><p><strong>Issuer:</strong> {{card.issuer}}</p><p><strong>Balance:</strong> ${{card.balance | number:2}}</p><p><strong>Available:</strong> ${{card.availableCredit | number:2}}</p></div></div>',
link:function(scope,element,attrs){
scope.selectCard=function(){
scope.onSelect();
};
element.find('.card-item').css('cursor','pointer');
}
};
}]);
})();