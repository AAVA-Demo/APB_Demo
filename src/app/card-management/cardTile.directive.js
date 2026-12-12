(function(){
'use strict';
angular.module('cardManagementModule').directive('cardTile',[function(){
return{
restrict:'E',
scope:{card:'=',onSelect:'&'},
template:'<div class="panel panel-default" style="cursor:pointer;" ng-click="onSelect({card:card})"><div class="panel-heading"><h4>{{card.cardType}} **** {{card.cardNumber}}</h4></div><div class="panel-body"><p><strong>Limit:</strong> {{card.creditLimit | currency}}</p><p><strong>Available:</strong> {{card.availableCredit | currency}}</p><p><strong>Outstanding:</strong> {{card.outstandingAmount | currency}}</p></div></div>'
};
}]);
})();