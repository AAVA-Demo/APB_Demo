(function(){
'use strict';
angular.module('creditCardApp').directive('cardItem',[function(){
return{restrict:'E',scope:{card:'=',onSelect:'&',selected:'='},template:'<div class="card-item" ng-class="{selected:selected}" ng-click="selectCard()"><h4>{{card.cardType}} - {{card.issuer}}</h4><p class="card-number">{{card.cardNumber}}</p><p><strong>Limit:</strong> {{card.creditLimit | currency}}</p><p><strong>Available:</strong> {{card.availableCredit | currency}}</p><p><strong>Status:</strong> <span ng-class="{\'status-active\':card.status===\'Active\',\'status-inactive\':card.status!==\'Active\'}">{{card.status}}</span></p></div>',link:function(scope){scope.selectCard=function(){scope.onSelect();};}};
}]);
})();