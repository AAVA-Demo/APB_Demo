(function(){
'use strict';
angular.module('cardManagementModule').directive('cardSwitcher',['CardService',function(CardService){
return{
restrict:'E',
scope:{cards:'='},
template:'<div class="dropdown"><button class="btn btn-default dropdown-toggle" type="button" data-toggle="dropdown">Switch Card <span class="caret"></span></button><ul class="dropdown-menu"><li ng-repeat="card in cards"><a href="#!/cards/{{card.cardId}}">{{card.cardNumber}}</a></li></ul></div>'
};
}]);
})();