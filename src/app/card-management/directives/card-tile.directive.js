(function(){
'use strict';
angular.module('multiCardManagement').directive('cardTile',function(){
return{
restrict:'E',
scope:{card:'=',onSelect:'&'},
template:'<div class="panel panel-default card-tile" ng-click="onSelect({card:card})">'+
'<div class="panel-body">'+
'<h4>{{card.maskedCardNumber}}</h4>'+
'<p><strong>Type:</strong> {{card.cardType}}</p>'+
'<p><strong>Balance:</strong> {{card.balance | currency}}</p>'+
'<p><strong>Limit:</strong> {{card.creditLimit | currency}}</p>'+
'<p><strong>Available:</strong> {{card.availableCredit | currency}}</p>'+
'<div class="progress">'+
'<div class="progress-bar" role="progressbar" ng-style="{width:card.utilizationRate+\'%\'}" ng-class="{\'progress-bar-danger\':card.utilizationRate>80,\'progress-bar-warning\':card.utilizationRate>50&&card.utilizationRate<=80,\'progress-bar-success\':card.utilizationRate<=50}">'+
'{{card.utilizationRate | number:1}}%'+
'</div>'+
'</div>'+
'</div>'+
'</div>'
};
});
})();