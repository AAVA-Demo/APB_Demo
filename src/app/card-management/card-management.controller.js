(function(){
'use strict';
angular.module('cardManagement').controller('CardManagementController',['CardRepositoryService','TransactionService','$routeParams','$scope',function(CardRepositoryService,TransactionService,$routeParams,$scope){
var vm=this;
vm.cards=[];
vm.selectedCard=null;
vm.spendAnalysis=null;
vm.loading=true;
vm.error=null;
function loadCards(){
CardRepositoryService.fetchUserCards('user123').then(function(response){
vm.cards=response.data;
vm.loading=false;
if($routeParams.cardId){
loadCardDetail($routeParams.cardId);
}
},function(error){
vm.error='Failed to load cards';
vm.loading=false;
});
}
function loadCardDetail(cardId){
CardRepositoryService.fetchCardById(cardId).then(function(response){
vm.selectedCard=response.data;
return TransactionService.fetchCardSpendAnalysis(cardId);
}).then(function(analysis){
vm.spendAnalysis=analysis;
},function(error){
vm.error='Failed to load card details';
});
}
vm.selectCard=function(cardId){
loadCardDetail(cardId);
};
loadCards();
}]);
})();