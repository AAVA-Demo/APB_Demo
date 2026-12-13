(function(){
'use strict';
angular.module('multiCardManagement').directive('cardList',function(){
return{
restrict:'E',
scope:{cards:'=',onSelect:'&'},
template:'<div class="row card-list-container">'+
'<div class="col-xs-12 col-sm-6 col-md-4" ng-repeat="card in cards track by card.cardId">'+
'<card-tile card="card" on-select="onSelect({card:card})"></card-tile>'+
'</div>'+
'</div>'
};
});
})();