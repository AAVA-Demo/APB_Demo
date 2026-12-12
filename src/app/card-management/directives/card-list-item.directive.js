(function(){
'use strict';
angular.module('cardManagementModule').directive('cardListItem',[function(){
return{
restrict:'E',
scope:{card:'=',onSelect:'&',selected:'='},
template:'<div class="card-item" ng-class="{selected:selected}" ng-click="onSelect({card:card})"><h4>{{card.cardType}} - {{card.maskedCardNumber}}</h4><p><strong>Issuer:</strong> {{card.issuer}}</p><p><strong>Credit Limit:</strong> ${{card.creditLimit|number:2}}</p><p><strong>Available Credit:</strong> ${{card.availableCredit|number:2}}</p><p><strong>Outstanding Balance:</strong> ${{card.outstandingBalance|number:2}}</p></div>'
};
}]);
})();