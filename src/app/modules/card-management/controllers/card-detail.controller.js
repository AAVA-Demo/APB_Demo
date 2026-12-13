(function(){
'use strict';
angular.module('cardManagementModule').controller('CardDetailController',['CardRegistryService','$routeParams','$scope',function(CardRegistryService,$routeParams,$scope){
var vm=this;
vm.card={};
vm.loading=true;
vm.cardId=$routeParams.cardId;
vm.loadCard=function(){
vm.loading=true;
CardRegistryService.getCardById(vm.cardId).then(function(card){
vm.card=card;
vm.loading=false;
});
};
vm.loadCard();
}]);
CardDetailController.$inject=['CardRegistryService','$routeParams','$scope'];
})();