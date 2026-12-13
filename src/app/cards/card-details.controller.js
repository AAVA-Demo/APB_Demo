(function(){
'use strict';
angular.module('creditCardApp').controller('CardDetailsController',['$scope','$routeParams','CardService',function($scope,$routeParams,CardService){
var vm=this;
vm.card=null;
vm.isLoading=true;
vm.$onInit=function(){
var cardId=$routeParams.cardId;
CardService.getUserCards().then(function(){
vm.card=CardService.getCardById(cardId);
vm.isLoading=false;
});
};
}]);
})();