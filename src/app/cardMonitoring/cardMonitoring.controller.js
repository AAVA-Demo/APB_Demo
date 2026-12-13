(function(){
'use strict';
angular.module('cardMonitoring.module').controller('CardMonitoringController',['CardManagementService','CardRepositoryFactory','TransactionProcessingFactory','UserProfileService',function(CardManagementService,CardRepositoryFactory,TransactionProcessingFactory,UserProfileService){
const vm=this;
vm.cardList=[];
vm.cardAnalyses=[];
vm.comparison=null;
vm.isLoading=true;
vm.errorMessage=null;
function init(){
vm.isLoading=true;
UserProfileService.getUserCards().then(function(userCards){
CardRepositoryFactory.getCards().then(function(cards){
vm.cardList=cards.slice(0,20);
const promises=vm.cardList.map(card=>TransactionProcessingFactory.getCardTransactions(card.cardId).then(txns=>CardManagementService.analyzeCardSpending(card.cardId,txns)));
Promise.all(promises).then(analyses=>{vm.cardAnalyses=analyses;vm.comparison=CardManagementService.compareCards(analyses);vm.isLoading=false;}).catch(err=>{vm.errorMessage='Failed to analyze card spending';vm.isLoading=false;});
},function(error){
vm.errorMessage='Failed to load cards';
vm.isLoading=false;
});
},function(error){
vm.errorMessage='Failed to load user cards';
vm.isLoading=false;
});
}
init();
}]);
})();