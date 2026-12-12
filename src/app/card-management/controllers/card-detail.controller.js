(function(){
'use strict';
angular.module('creditCardManagementModule').controller('CardDetailController',['CardManagementService','$routeParams','$location',function(CardManagementService,$routeParams,$location){
var vm=this;
vm.card=null;
vm.spending=null;
vm.isLoading=false;
vm.error=null;
vm.cardId=$routeParams.cardId;
vm.loadCardDetails=function(){
vm.isLoading=true;
vm.error=null;
CardManagementService.getCardById(vm.cardId).then(function(card){
vm.card=card;
return CardManagementService.getCardSpending(vm.cardId);
}).then(function(spending){
vm.spending=spending;
vm.isLoading=false;
},function(error){
vm.error='Failed to load card details. Please try again.';
vm.isLoading=false;
});
};
vm.goBack=function(){
$location.path('/cards');
};
vm.loadCardDetails();
}]);
})();