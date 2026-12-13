(function(){
'use strict';
angular.module('creditCard.management').controller('CardDetailController',['$scope','$stateParams','CreditCardDataService','CardRegistryFactory',function($scope,$stateParams,CreditCardDataService,CardRegistryFactory){
const vm=this;
vm.card=null;
vm.isLoading=true;
vm.error=null;
vm.cardId=$stateParams.cardId;
const init=function(){
vm.isLoading=true;
vm.error=null;
let cachedCard=CardRegistryFactory.getSelectedCard();
if(cachedCard&&cachedCard.cardId===vm.cardId){
vm.card=cachedCard;
vm.isLoading=false;
}else{
CreditCardDataService.getCardDetails(vm.cardId).then(card=>{
vm.card=card;
vm.isLoading=false;
}).catch(error=>{
vm.error='Failed to load card details. Please try again.';
vm.isLoading=false;
console.error('Card detail load error:',error);
});
}
};
init();
}]);
})();